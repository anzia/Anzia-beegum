import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  sendEmail(form: NgForm) {

    if (form.invalid) {
      return;
    }

    emailjs.send(
      'service_ho3o64e',     // e.g. service_xxxxx
      'template_lhpcf0s',    // e.g. template_xxxxx
      {
        from_name: form.value.name,
        from_email: form.value.email,
        subject: form.value.subject,
        message: form.value.message
      },
      'x-iBAXdUhJjfkLDwb'      // e.g. AbCdEfGhIjKl
    ).then(
      (response) => {
        console.log('SUCCESS!', response.status, response.text);
        alert('Message sent successfully!');
        form.reset();
      },
      (error) => {
        console.log('FAILED...', error);
        alert('Failed to send message. Try again later.');
      }
    );
  }
}
