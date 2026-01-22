

import { Injectable, signal } from '@angular/core';


export type availableLocale = 'es'|'en'|'fr'

@Injectable({providedIn: 'root'})
export class LocaleService {
    


    private currentLocal = signal<availableLocale>('en')

    constructor(){
        this.currentLocal.set(
            localStorage.getItem('locale') as availableLocale ?? 'es'
        )
    }

    get getLocale(){
        return this.currentLocal();
    }

    changeLocale(locale: availableLocale){
        localStorage.setItem('locale', locale);
        this.currentLocal.set(locale);
        window.location.reload();
    }


}