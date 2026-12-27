import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';

import { MainLayoutComponent } from './main-layout.component';

@NgModule({
  declarations: [MainLayoutComponent],
  imports: [
    RouterModule,
    MatToolbarModule,
    TranslatePipe,
  ],
  exports: [MainLayoutComponent]
})
export class LayoutModule {}
