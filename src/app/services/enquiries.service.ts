import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EnquiriesService {
  deleteEnquiry(id: number) {
    throw new Error('Method not implemented.');
  }
  updateEnquiry(editRow: any) {
    throw new Error('Method not implemented.');
  }

  apiUrl = 'http://localhost:8080/angular-admin/api/';

  constructor(private http: HttpClient) {}

  addEnquiry(data: any): Observable<any> {
    return this.http.post(this.apiUrl, + 'insert_enquiry.php', data);
  }

   getEnquiries(): Observable<any> {
    return this.http.get(this.apiUrl);   // VERY IMPORTANT RETURN
  }
}