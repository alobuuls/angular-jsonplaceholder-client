import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'day'
})
export class DayPipe implements PipeTransform {

  transform(value: string, msg?:string | undefined | null): string {
    const dayPos:number = new Date(value).getDay();

    if (!msg) {
      msg = 'El día';
    }

    if (!Number.isNaN(dayPos)) {
      const days: [string, string, string, string, string, string, string] = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
      const day: string = days[dayPos];
      return `${msg} ${value} es ${day}`;
    }

    return `${msg} ${value} no tiene un formato correcto`;
  }
}
