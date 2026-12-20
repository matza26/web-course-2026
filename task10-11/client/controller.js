const validateTransaction = ({ amount, category_id, date }) => {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Введите сумму больше 0';
  }
  if (!category_id) {
    return 'Выберите категорию';
  }
  if (!date) {
    return 'Укажите дату';
  }
  return null;
};

export const createController = (model, view) => {
  const refreshCategories = async () => {
    await model.loadCategories();
    const { categories, filters } = model.getState();
    view.renderCategoryOptions(categories);
    view.renderFilterCategories(categories, filters.category_id);
  };

  const refreshTransactions = async () => {
    await model.loadTransactions();
    view.renderTransactions(model.getState().transactions);
    view.renderSummary(model.getSummary());
  };

  const handleError = (error) => {
    view.showMessage(error.message === 'Failed to fetch' ? 'Сервер недоступен' : error.message);
  };

  const handleTransactionSubmit = async (transaction) => {
    const error = validateTransaction(transaction);
    if (error) {
      view.showMessage(error);
      return;
    }
    try {
      await model.saveTransaction(transaction);
      model.setEditing(null);
      view.resetTransactionForm(model.getState().categories);
      view.hideMessage();
      await refreshTransactions();
    } catch (requestError) {
      handleError(requestError);
    }
  };

  const handleTypeChange = () => {
    view.renderCategoryOptions(model.getState().categories);
  };

  const handleCancelEdit = () => {
    model.setEditing(null);
    view.resetTransactionForm(model.getState().categories);
  };

  const handleCategorySubmit = async (category) => {
    if (!category.name) {
      view.showMessage('Введите название категории');
      return false;
    }
    try {
      await model.addCategory(category);
      view.hideMessage();
      await refreshCategories();
      return true;
    } catch (requestError) {
      handleError(requestError);
      return false;
    }
  };

  const handleFiltersChange = async (filters) => {
    model.setFilters(filters);
    try {
      view.hideMessage();
      await refreshTransactions();
    } catch (requestError) {
      handleError(requestError);
    }
  };

  const handleEdit = (id) => {
    model.setEditing(id);
    view.fillTransactionForm(model.getEditingTransaction(), model.getState().categories);
  };

  const handleDelete = async (id) => {
    try {
      await model.removeTransaction(id);
      if (model.getState().editingId === id) {
        handleCancelEdit();
      }
      view.hideMessage();
      await refreshTransactions();
    } catch (requestError) {
      handleError(requestError);
    }
  };

  const init = async () => {
    view.bindTransactionSubmit(handleTransactionSubmit);
    view.bindTypeChange(handleTypeChange);
    view.bindCancelEdit(handleCancelEdit);
    view.bindCategorySubmit(handleCategorySubmit);
    view.bindFiltersChange(handleFiltersChange);
    view.bindListActions(handleEdit, handleDelete);
    view.renderFilters(model.getState().filters);
    try {
      await refreshCategories();
      await refreshTransactions();
    } catch (requestError) {
      handleError(requestError);
    }
  };

  return { init };
};
