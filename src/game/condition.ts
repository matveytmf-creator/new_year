/** Скрытое состояние Матвея и квартиры. Все числа 0–100 и влияют на игру. */
export class Condition {
  satiety = 60; // голодный медленнее восстанавливает силы
  fatigue = 0; // копится от бега, снижает восстановление
  mood = 60; // видно по лицу в зеркале и в итогах
  chaos = 0; // чем выше, тем чаще происшествия
  cleanliness = 0; // доля порядка, попадает в итоги

  reset() { Object.assign(this, { satiety: 60, fatigue: 0, mood: 60, chaos: 0, cleanliness: 0 }); }

  change(name: string, delta: number) {
    if (!['satiety', 'fatigue', 'mood', 'chaos', 'cleanliness'].includes(name)) return;
    const key = name as 'satiety';
    this[key] = Math.max(0, Math.min(100, this[key] + delta));
  }

  update(dt: number, gait: 'walk' | 'run' | 'sprint', moving: boolean) {
    this.change('satiety', -0.12 * dt);
    this.change('fatigue', (moving && gait !== 'walk' ? (gait === 'sprint' ? 1.6 : 0.5) : -0.6) * dt);
    this.change('chaos', -0.15 * dt);
  }

  /** Множитель восстановления выносливости. */
  get recovery() { return (1 - this.fatigue / 200) * (this.satiety < 25 ? 0.6 : 1); }
  /** Во сколько раз чаще случаются происшествия. */
  get trouble() { return 1 + this.chaos / 100; }
  get face() { return this.mood > 75 ? 'joy' : this.mood < 30 ? 'annoyed' : this.fatigue > 70 ? 'tired' : 'idle'; }
}
