import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { availableLocale, LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-basic-page',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BasicPage { 

  localService = inject(LocaleService);
  currentLocale = signal(inject(LOCALE_ID));


  nameLower = signal('luis felipe');
  nameUpper = signal('LUIS FELIPE');
  fullName = signal('lUIs fElIPe');


  customDate = signal(new Date());


  tickingDateEffect = effect((onCleanUp)=> {

    const interval = setInterval(() => {
      this.customDate.set(new Date());
      console.log('tick');
      
    }, 1000);

    onCleanUp(()=>{
      clearInterval(interval)
    })
  });


  changeLocale(locale: availableLocale){
    this.localService.changeLocale(locale);
  }

}
