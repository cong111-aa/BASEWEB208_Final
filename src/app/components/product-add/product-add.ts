import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSelectModule } from 'ng-zorro-antd/select';

@Component({
  selector: 'app-product-add',
  imports: [ReactiveFormsModule, NzSelectModule, NzFormModule, NzInputModule, NzButtonModule],
  templateUrl: './product-add.html',
  styleUrl: './product-add.css',
})
export class ProductAdd {
  productform = new FormGroup({
    name: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    image: new FormControl('', Validators.required),
  })

  http = inject(HttpClient);
  message = inject(NzMessageService);
  route = new Router();
  onSubmit = () => {
    const productdata = this.productform.value;
    this.http.post(`http://localhost:3000/products`, productdata).subscribe({
      next: (data) => {
        console.log(data);
        this.message.success("Thêm mới thành công");
        this.route.navigate(['/admin/products']);
      },
      error: (err) => {
        console.log(err);
        this.message.error("Thêm mới thất bại")
      }
    })
  }
}
