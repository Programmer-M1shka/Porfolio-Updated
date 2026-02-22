import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProjectsComponent } from './projects/projects.component';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    AppComponent,
    ProjectsComponent // ✅ standalone-ი imports-ში
  ],
  providers: [provideClientHydration()],
  bootstrap: [],
  declarations: [] // ← declarations ცარიელი
})
export class AppModule {}