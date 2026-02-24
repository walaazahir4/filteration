import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './components/home/home';
import { Footer } from './components/footer/footer';
import { Contact } from './components/contact/contact';
import { Cards } from './components/cards/cards';
import { About } from './components/about/about';
import { Services } from './components/services/services';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Footer, Contact, Cards, About, Services],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-task');
}
