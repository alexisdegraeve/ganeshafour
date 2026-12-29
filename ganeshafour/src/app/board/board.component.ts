import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy } from '@angular/core';

type Cell = 0 | 1 | 2; // 0 empty, 1 player, 2 computer
type Lang = 'fr' | 'en';

interface Move {
  row: number;
  col: number;
}

@Component({
  selector: 'app-board',
  imports: [CommonModule],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
})
export class BoardComponent implements OnDestroy {
  readonly rows = 6;
  readonly cols = 7;
  readonly rowIndexes = [0, 1, 2, 3, 4, 5];
  readonly colIndexes = [0, 1, 2, 3, 4, 5, 6];

  board: Cell[][] = this.createBoard();
  lastMove: Move | null = null;
  startgame = false;
  winner: 1 | 2 | null = null;
  isDraw = false;
  isComputerThinking = false;
  lang: Lang = 'fr';
  elapsedSeconds = 0;

  private timerId: ReturnType<typeof setInterval> | null = null;
  private computerTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private gameToken = 0;
  private destroyed = false;

  constructor(private cdr: ChangeDetectorRef) {}

  readonly i18n: Record<Lang, Record<string, string>> = {
    fr: {
      start: 'Jouer',
      stop: 'Arrêter',
      restart: 'Rejouer',
      turnPlayer: 'À toi de jouer',
      turnComputer: "L'ordinateur réfléchit…",
      youWin: 'Bravo, tu as gagné !',
      youWinSub: 'Super partie : tu as aligné 4 jetons. Ganesha est fier de toi !',
      youLose: "L'ordinateur gagne cette manche",
      youLoseSub: "Pas grave, même les héros perdent parfois. Une revanche ?",
      draw: 'Match nul !',
      drawSub: "La grille est pleine, personne n'a aligné 4 jetons.",
      player: 'Toi',
      computer: 'Ordinateur',
      time: 'Temps',
      wins: 'Victoire !',
      loses: 'Défaite',
      drawTitle: 'Égalité',
      language: 'Langue',
      subtitle: 'Aligne 4 jetons pour gagner',
    },
    en: {
      start: 'Play',
      stop: 'Stop',
      restart: 'Play again',
      turnPlayer: 'Your turn',
      turnComputer: 'Computer is thinking…',
      youWin: 'Congrats, you won!',
      youWinSub: 'Great game — you connected 4. Ganesha is proud of you!',
      youLose: 'The computer wins this round',
      youLoseSub: "No worries, even heroes lose sometimes. Rematch?",
      draw: "It's a draw!",
      drawSub: 'The board is full — no one connected 4.',
      player: 'You',
      computer: 'Computer',
      time: 'Time',
      wins: 'Victory!',
      loses: 'Defeat',
      drawTitle: 'Draw',
      language: 'Language',
      subtitle: 'Connect 4 tokens to win',
    },
  };

  ngOnDestroy(): void {
    this.destroyed = true;
    this.clearTimer();
    this.clearComputerTimeout();
  }

  t(key: string): string {
    return this.i18n[this.lang][key] ?? key;
  }

  setLang(lang: Lang): void {
    this.lang = lang;
  }

  get formattedTime(): string {
    const minutes = Math.floor(this.elapsedSeconds / 60);
    const seconds = this.elapsedSeconds % 60;
    return `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  private pad(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  start(): void {
    this.gameToken++;
    this.clearComputerTimeout();
    this.board = this.createBoard();
    this.lastMove = null;
    this.winner = null;
    this.isDraw = false;
    this.isComputerThinking = false;
    this.startgame = true;
    this.elapsedSeconds = 0;
    this.startTimer();
  }

  stop(): void {
    this.gameToken++;
    this.clearComputerTimeout();
    this.clearTimer();
    this.startgame = false;
    this.isComputerThinking = false;
    this.winner = null;
    this.isDraw = false;
    this.lastMove = null;
    this.board = this.createBoard();
    this.elapsedSeconds = 0;
  }

  onCellClick(col: number): void {
    if (!this.startgame || this.isComputerThinking || this.winner || this.isDraw) {
      return;
    }

    const row = this.getAvailableRow(col);
    if (row === null) {
      return;
    }

    this.placeToken(row, col, 1);

    if (this.checkWinner(row, col, 1)) {
      this.winner = 1;
      this.endGame();
      return;
    }

    if (this.isBoardFull()) {
      this.isDraw = true;
      this.endGame();
      return;
    }

    this.scheduleComputerMove();
  }

  isJustPlayed(row: number, col: number): boolean {
    return this.lastMove?.row === row && this.lastMove?.col === col;
  }

  isWinningCell(row: number, col: number): boolean {
    if (!this.winner) return false;
    return this.winningCells.some((c) => c.row === row && c.col === col);
  }

  winningCells: Move[] = [];

  private createBoard(): Cell[][] {
    return Array.from({ length: this.rows }, () => Array<Cell>(this.cols).fill(0));
  }

  private startTimer(): void {
    this.clearTimer();
    this.timerId = setInterval(() => {
      if (this.destroyed) return;
      this.elapsedSeconds++;
      this.cdr.detectChanges();
    }, 1000);
  }

  private clearTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private clearComputerTimeout(): void {
    if (this.computerTimeoutId) {
      clearTimeout(this.computerTimeoutId);
      this.computerTimeoutId = null;
    }
  }

  private endGame(): void {
    this.isComputerThinking = false;
    this.clearTimer();
    this.clearComputerTimeout();
  }

  private placeToken(row: number, col: number, player: 1 | 2): void {
    this.board[row][col] = player;
    this.lastMove = { row, col };
  }

  private getAvailableRow(col: number): number | null {
    if (col < 0 || col >= this.cols) return null;
    for (let row = this.rows - 1; row >= 0; row--) {
      if (this.board[row][col] === 0) {
        return row;
      }
    }
    return null;
  }

  private isBoardFull(): boolean {
    return this.board[0].every((cell) => cell !== 0);
  }

  private scheduleComputerMove(): void {
    this.isComputerThinking = true;
    const token = this.gameToken;
    this.clearComputerTimeout();
    this.computerTimeoutId = setTimeout(() => {
      try {
        if (token !== this.gameToken || this.winner || this.isDraw) {
          return;
        }

        const move = this.pickComputerMove();
        if (move) {
          this.placeToken(move.row, move.col, 2);

          if (this.checkWinner(move.row, move.col, 2)) {
            this.winner = 2;
            this.endGame();
            return;
          }

          if (this.isBoardFull()) {
            this.isDraw = true;
            this.endGame();
            return;
          }
        }
      } finally {
        // Débloquer le tour joueur uniquement si cette action est encore la partie en cours
        if (token === this.gameToken && !this.winner && !this.isDraw) {
          this.isComputerThinking = false;
        }
        if (!this.destroyed) {
          this.cdr.detectChanges();
        }
      }
    }, 1500);
  }

  private pickComputerMove(): Move | null {
    // 1. Win if possible
    const winMove = this.findBestMove(2);
    if (winMove) return winMove;

    // 2. Block player's winning move
    const blockMove = this.findBestMove(1);
    if (blockMove) return blockMove;

    // 3. Prefer center, then near center
    const preferred = [3, 2, 4, 1, 5, 0, 6];
    const candidates = preferred.filter((col) => this.getAvailableRow(col) !== null);

    // Pick among the best central options with a bit of randomness
    const top = candidates.slice(0, 3);
    const chosenCol = top.length > 0
      ? top[Math.floor(Math.random() * top.length)]
      : candidates[Math.floor(Math.random() * candidates.length)];

    if (chosenCol === undefined) return null;
    const row = this.getAvailableRow(chosenCol);
    if (row === null) return null;
    return { row, col: chosenCol };
  }

  private findBestMove(player: 1 | 2): Move | null {
    for (let col = 0; col < this.cols; col++) {
      const row = this.getAvailableRow(col);
      if (row === null) continue;
      this.board[row][col] = player;
      const wins = this.hasFour(row, col, player);
      this.board[row][col] = 0;
      if (wins) {
        return { row, col };
      }
    }
    return null;
  }

  private checkWinner(row: number, col: number, player: 1 | 2): boolean {
    const line = this.getWinningLine(row, col, player);
    if (line.length >= 4) {
      this.winningCells = line;
      return true;
    }
    this.winningCells = [];
    return false;
  }

  private hasFour(row: number, col: number, player: 1 | 2): boolean {
    return this.getWinningLine(row, col, player).length >= 4;
  }

  private getWinningLine(row: number, col: number, player: 1 | 2): Move[] {
    const directions = [
      { dr: 0, dc: 1 },  // horizontal
      { dr: 1, dc: 0 },  // vertical
      { dr: 1, dc: 1 },  // diag down-right
      { dr: 1, dc: -1 }, // diag down-left
    ];

    for (const { dr, dc } of directions) {
      const line: Move[] = [{ row, col }];

      // forward
      let r = row + dr;
      let c = col + dc;
      while (r >= 0 && r < this.rows && c >= 0 && c < this.cols && this.board[r][c] === player) {
        line.push({ row: r, col: c });
        r += dr;
        c += dc;
      }

      // backward
      r = row - dr;
      c = col - dc;
      while (r >= 0 && r < this.rows && c >= 0 && c < this.cols && this.board[r][c] === player) {
        line.push({ row: r, col: c });
        r -= dr;
        c -= dc;
      }

      if (line.length >= 4) {
        return line;
      }
    }

    return [];
  }
}
