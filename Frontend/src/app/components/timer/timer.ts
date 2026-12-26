import {Component, CUSTOM_ELEMENTS_SCHEMA, signal} from '@angular/core'
import { randomScrambleForEvent } from 'cubing/scramble'
import 'cubing/twisty';

@Component({
  imports: [],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-timer',
  styleUrl: './timer.css',
  templateUrl: './timer.html',
})
export class Timer {
  Timer(){

  }

  scramble = signal("Geneando...");
  generatedScramble = signal("");
  async newScramble(){
    const alg = await randomScrambleForEvent('minx');
    this.scramble.set(alg.toString());
    this.generatedScramble.set(alg.toString());
  }

}
