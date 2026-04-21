import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageService } from 'ng-zorro-antd/message';
import { IProduct } from '../../interfaces/product';
import { HttpClient } from '@angular/common/http';
import { NzSelectModule } from 'ng-zorro-antd/select';

@Component({
  selector: 'app-product-edit',
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule, NzButtonModule, NzSelectModule],
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.css',
})
export class ProductEdit {
  productform = new FormGroup({
    name: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    image: new FormControl('', Validators.required),
  })

  message = inject(NzMessageService);
  route = inject(ActivatedRoute);
  router = new Router();
  product: IProduct = {} as IProduct;
  changdt = inject(ChangeDetectorRef);
  http = inject(HttpClient);
  id = this.route.snapshot.params['id'];

  ngOnInit() {
    this.http.get<IProduct>(`http://localhost:3000/products/${this.id}`).subscribe({
      next: (data) => {
        this.productform.controls.name.setValue(data.name)
        this.productform.controls.category.setValue(data.category)
        this.productform.controls.price.setValue(data.price)
        this.productform.controls.image.setValue(data.image)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
  onSubmit = () => {
    const productdata = this.productform.value;
    this.http.put(`http://localhost:3000/products/${this.id}`, productdata).subscribe({
      next: (data) => {
        console.log(data)
        this.message.success("Cập nhật thành công")
        this.router.navigate(['/admin/products'])
      },
      error: (err) => {
        console.log(err);
        this.message.error("Cập nhật thất bại")
      }
    })
  }
}
