import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  constructor() {
  emailjs.init('x-iBAXdUhJjfkLDwb'); // your public key
}

 sendEmail(form: NgForm) {
    if (form.invalid) {
      return;
    }

    emailjs.send(
      'service_ho3o64e',
      'template_lhpcf0s',
      {
        from_name: form.value.name,
        from_email: form.value.email,
        subject: form.value.subject,
        message: form.value.message
      }
    ).then(
      () => {
        alert('Message sent successfully!');
        form.reset();
      },
      () => {
        alert('Failed to send message. Try again later.');
      }
    );
  }
}