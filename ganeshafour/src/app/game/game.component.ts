import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BoardComponent } from "../board/board.component";

@Component({
  selector: 'app-game',
  imports: [BoardComponent],
  templateUrl: './game.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './game.component.scss'
})
export class GameComponent {

}
