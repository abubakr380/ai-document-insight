import { bootstrapApplication } from "@angular/platform-browser";
import { provideAnimations } from "@angular/platform-browser/animations";
import { AppComponent } from "./app/app.component";
import "./index.css";

bootstrapApplication(AppComponent, {
  providers: [provideAnimations()],
});
