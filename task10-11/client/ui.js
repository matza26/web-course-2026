const TYPE_LABELS = { income: 'Доход', expense: 'Расход' };

const createOption = (value, text) => {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = text;
  return option;
};

const createButton = (text, action, id) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.dataset.action = action;
  button.dataset.id = id;
  return button;
};

const createCell = (text) => {
  const cell = document.createElement('td');
  cell.textContent = text;
  return cell;
};

export const createView = () => {
  const transactionForm = document.querySelector('#transaction-form');
  const categoryForm = document.querySelector('#category-form');
  const filtersForm = document.querySelector('#filters-form');
  const list = document.querySelector('#transactions-list');
  const message = document.querySelector('#message');

  const renderCategoryOptions = (categories) => {
    const type = transactionForm.elements.type.value;
    const select = transactionForm.elements.category_id;
    const current = select.value;
    select.replaceChildren(
      createOption('', 'Категория'),
      ...categories
        .filter((category) => category.type === type)
        .map((category) => createOption(category.id, category.name))
    );
    select.value = current;
  };

  const renderFilterCategories = (categories, selected) => {
    filtersForm.elements.category_id.replaceChildren(
      createOption('', 'Все категории'),
      ...categories.map((category) =>
        createOption(category.id, `${category.name} (${TYPE_LABELS[category.type]})`)
      )
    );
    filtersForm.elements.category_id.value = selected;
  };

  const renderFilters = (filters) => {
    Object.entries(filters).forEach(([name, value]) => {
      filtersForm.elements[name].value = value;
    });
  };

  const renderTransactions = (transactions) => {
    list.replaceChildren(
      ...transactions.map((transaction) => {
        const row = document.createElement('tr');
        row.className = transaction.type;
        const actions = document.createElement('td');
        actions.append(
          createButton('Изменить', 'edit', transaction.id),
          createButton('Удалить', 'delete', transaction.id)
        );
        row.append(
          createCell(transaction.date),
          createCell(transaction.category_name),
          createCell(`${transaction.type === 'income' ? '+' : '-'}${transaction.amount}`),
          createCell(transaction.comment || ''),
          actions
        );
        return row;
      })
    );
  };

  const renderSummary = ({ income, expense, balance }) => {
    document.querySelector('#income-total').textContent = income.toFixed(2);
    document.querySelector('#expense-total').textContent = expense.toFixed(2);
    document.querySelector('#balance-total').textContent = balance.toFixed(2);
  };

  const fillTransactionForm = (transaction, categories) => {
    const { elements } = transactionForm;
    elements.amount.value = transaction.amount;
    elements.type.value = transaction.type;
    renderCategoryOptions(categories);
    elements.category_id.value = transaction.category_id;
    elements.date.value = transaction.date;
    elements.comment.value = transaction.comment || '';
    document.querySelector('#form-title').textContent = 'Редактирование операции';
    document.querySelector('#submit-button').textContent = 'Сохранить';
    document.querySelector('#cancel-button').hidden = false;
  };

  const resetTransactionForm = (categories) => {
    transactionForm.reset();
    renderCategoryOptions(categories);
    document.querySelector('#form-title').textContent = 'Новая операция';
    document.querySelector('#submit-button').textContent = 'Добавить';
    document.querySelector('#cancel-button').hidden = true;
  };

  const getTransactionData = () => {
    const { elements } = transactionForm;
    return {
      amount: Number(elements.amount.value),
      category_id: Number(elements.category_id.value),
      date: elements.date.value,
      comment: elements.comment.value.trim(),
    };
  };

  const getCategoryData = () => ({
    name: categoryForm.elements.name.value.trim(),
    type: categoryForm.elements.type.value,
  });

  const getFiltersData = () => Object.fromEntries(new FormData(filtersForm));

  const showMessage = (text) => {
    message.textContent = text;
    message.hidden = false;
  };

  const hideMessage = () => {
    message.hidden = true;
  };

  const bindTransactionSubmit = (handler) => {
    transactionForm.addEventListener('submit', (event) => {
      event.preventDefault();
      handler(getTransactionData());
    });
  };

  const bindTypeChange = (handler) => {
    transactionForm.elements.type.addEventListener('change', handler);
  };

  const bindCancelEdit = (handler) => {
    document.querySelector('#cancel-button').addEventListener('click', handler);
  };

  const bindCategorySubmit = (handler) => {
    categoryForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (await handler(getCategoryData())) {
        categoryForm.reset();
      }
    });
  };

  const bindFiltersChange = (handler) => {
    filtersForm.addEventListener('change', () => handler(getFiltersData()));
  };

  const bindListActions = (onEdit, onDelete) => {
    list.addEventListener('click', (event) => {
      const { action, id } = event.target.dataset;
      if (action === 'edit') {
        onEdit(Number(id));
      }
      if (action === 'delete') {
        onDelete(Number(id));
      }
    });
  };

  return {
    renderCategoryOptions,
    renderFilterCategories,
    renderFilters,
    renderTransactions,
    renderSummary,
    fillTransactionForm,
    resetTransactionForm,
    showMessage,
    hideMessage,
    bindTransactionSubmit,
    bindTypeChange,
    bindCancelEdit,
    bindCategorySubmit,
    bindFiltersChange,
    bindListActions,
  };
};
