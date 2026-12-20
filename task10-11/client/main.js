import { createModel } from './model.js';
import { createView } from './ui.js';
import { createController } from './controller.js';

createController(createModel(), createView()).init();
