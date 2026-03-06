import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  login(form: any) {

  if(form.invalid){
    return;
  }

  console.log("Email:", this.email);
  console.log("Password:", this.password);

    const data = {
      email: this.email,
      password: this.password
    };

    this.http.post<any>('https://testing1.raisoni.net/ankit/api/login_code.php', data)
.subscribe({
  next: (res:any) => {

    console.log("API RESPONSE:", res);

    if(res.status){

      console.log("TOKEN:", res.token);

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      this.router.navigate(['/dashboard']);

    }else{
      alert(res.msg || "Login failed");
    }

  },
  error: (err) => {
    console.log(err);
  }
});

  }

}