import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from '@features/layout/main-layout.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: '/raffstores',
        pathMatch: 'full'
    },
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: 'raffstores',
                loadChildren: () => import('./features/raffstores/raffstores.module').then(m => m.RaffstoresModule)
            }
        ]
    },
    {
        path: '**',
        redirectTo: '/raffstores'
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, {
        enableTracing: false, // Set to true for debugging
        useHash: false,
        scrollPositionRestoration: 'top'
    })],
    exports: [RouterModule]
})
export class AppRoutingModule {}
