import { NgModule, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';
import * as i0 from "@angular/core";
export class AppModule {
    static ɵfac = function AppModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: AppModule, bootstrap: [App] });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ providers: [
            provideHttpClient(),
            provideBrowserGlobalErrorListeners(),
            provideZoneChangeDetection({ eventCoalescing: true }),
        ], imports: [BrowserModule,
            CommonModule,
            FormsModule,
            MatButtonModule,
            MatCardModule,
            MatFormFieldModule,
            MatInputModule,
            MatSelectModule,
            AppRoutingModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppModule, [{
        type: NgModule,
        args: [{
                declarations: [App],
                imports: [
                    BrowserModule,
                    CommonModule,
                    FormsModule,
                    MatButtonModule,
                    MatCardModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    AppRoutingModule,
                ],
                providers: [
                    provideHttpClient(),
                    provideBrowserGlobalErrorListeners(),
                    provideZoneChangeDetection({ eventCoalescing: true }),
                ],
                bootstrap: [App],
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(AppModule, { declarations: [App], imports: [BrowserModule,
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        AppRoutingModule] }); })();
