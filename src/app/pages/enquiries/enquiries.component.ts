import { Component, OnInit } from '@angular/core';
import { EnquiriesService } from 'src/app/services/enquiries.service';
@Component({
  selector: 'app-enquiries',
  templateUrl: './enquiries.component.html',
  styleUrls: ['./enquiries.component.css']
})
export class EnquiriesComponent implements OnInit {

  showModal: boolean | undefined;
enquiry: any;
  rows: any;

  constructor(private enquiriesService: EnquiriesService) {}

  // ================= INIT =================
  ngOnInit(): void {
    this.getEnquiries();
  }

  // ================= GET DATA =================
  enquiries: any[] = [];
  filteredData: any[] = [];

  getEnquiries() {
  this.enquiriesService.getEnquiries().subscribe((res: any) => {
    this.enquiries = res || [];
    this.filteredData = [...this.enquiries];
  });
}

  // ================= VIEW =================
  viewModal = false;
  selectedRow: any = null;

  viewEnquiry(row: any) {
    this.selectedRow = row;
    this.viewModal = true;
  }

  closeViewModal() {
    this.viewModal = false;
  }

  // ================= EDIT =================
  editRow: any = {};
  editModal = false;

editEnquiry(row: any) {
  this.editRow = { ...row };   // copy row data
  this.editModal = true;
}

 closeEditModal() {
  this.editModal = false;
}

 updateEnquiry() {
  this.enquiriesService.updateEnquiry(this.editRow).subscribe((res:any)=>{
    console.log(res);

    this.getEnquiries();  // reload table
    this.closeEditModal();
  });
}

  // ================= DELETE =================
  deleteId: number | null = null;
  showDeleteModal = false;

  openDeleteModal(id: number) {
    this.deleteId = id;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.deleteId = null;
  }

  confirmDelete() {
  if (this.deleteId !== null) {

    this.enquiriesService.deleteEnquiry(this.deleteId).subscribe({
      next: (res: any) => {

        // Remove deleted row from table
        this.rows = this.rows.filter((r: any) => r.id !== this.deleteId);

        this.closeDeleteModal();

        alert("Deleted successfully");

      },
      error: (err) => {
        console.error(err);
      }
    });

  }
}

  // deleteEnquiry(id: number) {
  //   this.enquiriesService.deleteEnquiry(id).subscribe(() => {
  //     this.getEnquiries();
  //     this.closeDeleteModal();
  //   });
  // }

  // ================= ADD =================
  addModal = false;

  newRow: any = {
    name: '',
    email: '',
    mobile: '',
    city: ''
  };

  openAddModal() {
    this.addModal = true;
  }

  closeAddModal() {
    this.addModal = false;
    this.newRow = {
      name: '',
      email: '',
      mobile: '',
      city: ''
    };
  }

  saveEnquiry() {
  console.log("Clicked Save");
  console.log(this.newRow);

  this.enquiriesService.addEnquiry(this.newRow).subscribe(
    (res:any) => {
      console.log("API Response:", res);
      this.getEnquiries();
      this.closeAddModal();
    },
    (error) => {
      console.error("API Error:", error);
    }
  );
}

  // ================= SEARCH =================
  searchText: string = '';

  applyFilter() {
    const search = this.searchText.toLowerCase();

    this.filteredData = this.enquiries.filter(e =>
      e.name.toLowerCase().includes(search) ||
      e.email.toLowerCase().includes(search) ||
      e.city.toLowerCase().includes(search) ||
      e.mobile.includes(search)
    );

    this.currentPage = 1;
  }

  // ================= PAGINATION =================
  currentPage: number = 1;
  pageSize: number = 4;

  get totalPages(): number {
    return Math.ceil(this.filteredData.length / this.pageSize);
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredData.slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }
}