import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { About } from '../about/about';
import { Services } from '../services/services';
import { Cards } from '../cards/cards';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [Footer, About, Services, Cards, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
