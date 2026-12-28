import { Component } from '@angular/core';

@Component({
    standalone: false,
    templateUrl: './welcome.component.html'
})
export class WelcomeComponent {
    public pageTitle: string = 'Welcome';
}
