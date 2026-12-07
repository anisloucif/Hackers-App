import { Component } from '@angular/core';
import { HackerForm } from '../../components/hacker-form/hacker-form';
import { HackerList } from '../../components/hacker-list/hacker-list';

@Component({
  selector: 'app-home',
  imports: [HackerForm, HackerList],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
}
