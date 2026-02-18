import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./core/component/navbar/navbar";
import { Cresources } from "./features/cresources/cresources";
import { Skills } from "./features/skills/skills";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Cresources, Skills],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
