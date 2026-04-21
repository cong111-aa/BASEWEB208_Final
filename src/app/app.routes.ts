import { Routes } from '@angular/router';
import { Client } from './layout/client/client';
import { Admin } from './layout/admin/admin';
import { Home } from './pages/home/home';
import { Detail } from './pages/detail/detail';
import { Product } from './components/product/product';
import { ProductAdd } from './components/product-add/product-add';
import { ProductEdit } from './components/product-edit/product-edit';

export const routes: Routes = [
    {
        path: '', component: Client, children: [
            { path: '', component: Home },
            { path: 'detail', component: Detail }
        ]
    },
    {
        path: 'admin', component: Admin, children: [
            { path: 'products', component: Product },
            { path: 'products/add', component: ProductAdd },
            { path: 'products/edit/:id', component: ProductEdit }


            // Tạo router ở đây
        ]
    }
];
