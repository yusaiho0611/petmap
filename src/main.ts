import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { installDefaultMarkerIcon } from './app/map-icons';

// 要在任何地圖 render 之前換好，否則 Leaflet 會用猜出嚟嘅錯路徑。
installDefaultMarkerIcon();

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));
