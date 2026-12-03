'use strict';

class PostsModel {
  #listeners = [];
  #apiUrl;
  #pageSize;
  #state = {
    posts: [],
    query: '',
    isLoading: false,
    hasMore: true,
    error: null,
  };

  constructor({ apiUrl, pageSize }) {
    this.#apiUrl = apiUrl;
    this.#pageSize = pageSize;
  }

  subscribe(listener) {
    this.#listeners.push(listener);
  }

  #notify() {
    const snapshot = this.getSnapshot();
    this.#listeners.forEach((listener) => listener(snapshot));
  }

  getSnapshot() {
    return {
      ...this.#state,
      filtered: this.#getFilteredPosts(),
    };
  }

  #canLoad() {
    const { isLoading, hasMore, error } = this.#state;
    return !isLoading && hasMore && !error;
  }

  async loadNextPage() {
    if (!this.#canLoad()) {
      return;
    }

    this.#state.isLoading = true;
    this.#notify();

    try {
      const start = this.#state.posts.length;
      const response = await fetch(
        `${this.#apiUrl}?_start=${start}&_limit=${this.#pageSize}`
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const batch = await response.json();
      this.#state.posts.push(...batch);

      if (batch.length < this.#pageSize) {
        this.#state.hasMore = false;
      }
    } catch (error) {
      this.#state.error = error;
    } finally {
      this.#state.isLoading = false;
    }

    this.#notify();
  }

  setQuery(rawQuery) {
    this.#state.query = rawQuery.trim().toLowerCase();
    this.#notify();
  }

  clearError() {
    this.#state.error = null;
  }

  #getFilteredPosts() {
    const { posts, query } = this.#state;
    if (!query) {
      return posts;
    }
    return posts.filter((post) => post.title.toLowerCase().includes(query));
  }
}


class PostsView {
  #el;
  #observer = null;

  constructor(root = document) {
    const byId = (id) => root.getElementById(id);
    this.#el = {
      posts: byId('posts'),
      search: byId('search'),
      counter: byId('counter'),
      empty: byId('empty'),
      loader: byId('loader'),
      error: byId('error'),
      errorText: byId('error-text'),
      retry: byId('retry'),
      end: byId('end'),
      sentinel: byId('sentinel'),
    };
  }

  render(state) {
    this.#renderPosts(state);
    this.#renderStatus(state);
  }

  #renderPosts({ posts, filtered, query }) {
    const cards = filtered.map((post) => this.#createCard(post, query));
    this.#el.posts.replaceChildren(...cards);
    this.#el.counter.textContent = `Загружено: ${posts.length}, показано: ${filtered.length}`;
  }

  #renderStatus({ posts, filtered, isLoading, hasMore, error }) {
    const hasError = Boolean(error);

    this.#el.loader.hidden = !isLoading;
    this.#el.error.hidden = !hasError;
    this.#el.end.hidden = hasMore || hasError || isLoading;
    this.#el.empty.hidden = !(posts.length > 0 && filtered.length === 0 && !isLoading);

    if (hasError) {
      this.#el.errorText.textContent = this.#getErrorMessage(error);
    }
  }

  #createCard(post, query) {
    const card = document.createElement('article');
    card.className = 'card';

    const author = document.createElement('p');
    author.className = 'card__author';
    author.textContent = `Автор: ${post.userId}`;

    const title = document.createElement('h2');
    title.className = 'card__title';
    title.append(this.#highlight(post.title, query));

    const body = document.createElement('p');
    body.className = 'card__body';
    body.textContent = post.body;

    card.append(author, title, body);
    return card;
  }

  #highlight(text, query) {
    const fragment = document.createDocumentFragment();

    if (!query) {
      fragment.append(text);
      return fragment;
    }

    const lowerText = text.toLowerCase();
    let position = 0;
    let index = lowerText.indexOf(query, position);

    while (index !== -1) {
      if (index > position) {
        fragment.append(text.slice(position, index));
      }

      const mark = document.createElement('mark');
      mark.className = 'highlight';
      mark.textContent = text.slice(index, index + query.length);
      fragment.append(mark);

      position = index + query.length;
      index = lowerText.indexOf(query, position);
    }

    if (position < text.length) {
      fragment.append(text.slice(position));
    }

    return fragment;
  }

  #getErrorMessage(error) {
    if (error instanceof TypeError) {
      return 'Не удалось связаться с сервером. Проверьте подключение к интернету и попробуйте снова.';
    }
    if (error.message.startsWith('HTTP')) {
      return `Сервер вернул ошибку (${error.message}). Попробуйте повторить запрос позже.`;
    }
    return 'Не удалось загрузить посты. Попробуйте ещё раз.';
  }

  bindSearchInput(handler) {
    this.#el.search.addEventListener('input', () => handler(this.#el.search.value));
  }

  bindRetry(handler) {
    this.#el.retry.addEventListener('click', handler);
  }

  observeSentinel(handler, rootMargin) {
    this.#observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          handler();
        }
      },
      { rootMargin }
    );
    this.#observer.observe(this.#el.sentinel);
  }

  recheckSentinel() {
    if (!this.#observer) {
      return;
    }
    this.#observer.unobserve(this.#el.sentinel);
    this.#observer.observe(this.#el.sentinel);
  }
}


class PostsController {
  #model;
  #view;
  #config;
  #debounceTimer = null;

  constructor(model, view, config) {
    this.#model = model;
    this.#view = view;
    this.#config = config;
  }

  init() {
    this.#model.subscribe((state) => this.#handleModelChange(state));
    this.#view.bindSearchInput((value) => this.#handleSearchInput(value));
    this.#view.bindRetry(() => this.#handleRetry());
    this.#view.observeSentinel(
      () => this.#model.loadNextPage(),
      this.#config.sentinelMargin
    );
  }

  #handleModelChange(state) {
    this.#view.render(state);
    if (!state.isLoading) {
      this.#view.recheckSentinel();
    }
  }

  #handleSearchInput(value) {
    clearTimeout(this.#debounceTimer);
    this.#debounceTimer = setTimeout(
      () => this.#model.setQuery(value),
      this.#getDebounceDelay(value)
    );
  }

  #getDebounceDelay(value) {
    const length = value.trim().length;
    const isShort = length > 0 && length <= this.#config.shortQueryLength;
    return isShort ? this.#config.debounceDelayShort : this.#config.debounceDelay;
  }

  #handleRetry() {
    this.#model.clearError();
    this.#model.loadNextPage();
  }
}


class App {
  static CONFIG = Object.freeze({
    apiUrl: 'https://jsonplaceholder.typicode.com/posts',
    pageSize: 10,
    debounceDelay: 300,
    debounceDelayShort: 2000,
    shortQueryLength: 4,
    sentinelMargin: '0px 0px 200px 0px',
  });

  #model;
  #view;
  #controller;

  constructor(root = document, config = App.CONFIG) {
    this.#model = new PostsModel(config);
    this.#view = new PostsView(root);
    this.#controller = new PostsController(this.#model, this.#view, config);
  }

  start() {
    this.#controller.init();
  }
}

new App().start();