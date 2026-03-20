import { Component } from '@angular/core';

@Component({
  template: '<h2 i18n="@@error.serverError">Erreur 500 : Erreur interne du serveur</h2>',
})
export class UncaughtErrorComponent  { }
