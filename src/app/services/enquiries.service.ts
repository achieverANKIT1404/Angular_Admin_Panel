import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EnquiriesService {
  

  private apiUrl = 'https://testing1.raisoni.net/ankit/api/';

  constructor(private http: HttpClient) {}

  addEnquiry(data: any) {
  return this.http.post(this.apiUrl + 'insert_enquiry.php', data);
}

getEnquiries(): Observable<any> {
  return this.http.get(this.apiUrl + 'select_enquiry.php'); 
}

updateEnquiry(data: any): Observable<any> {
  return this.http.post(this.apiUrl + 'update_enquiry.php', data);
}

 deleteEnquiry(id: number) {
  return this.http.delete(this.apiUrl + 'delete_enquiry.php?id=' + id);
}
 
}