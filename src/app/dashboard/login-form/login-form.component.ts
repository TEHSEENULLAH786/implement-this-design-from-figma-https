import { Component, signal } from '@angular/core';
import { PasswordFieldComponent } from '../password-field/password-input-field.component';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [PasswordFieldComponent],
  template: `
    <div class="form-section">
      <div class="field-group">
        <label class="field-label">Email</label>
        <div class="input-wrapper email-input">
          <input type="text" [value]="emailValue()" readonly />
        </div>
      </div>
      <app-password-field label="Set-Password" value="••••••••••••••••" placeholder="Enter password" />
      <app-password-field label="Re-type Password" value="••••••••••••••••" placeholder="Re-enter password" />
    </div>
  `,
  styles: [`
    :host { display: block; }
    .form-section {
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 389px;
    }
    .field-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .field-label {
      font-size: 14px;
      color: #030033;
      font-weight: 500;
      font-family: 'Readex Pro', sans-serif;
    }
    .input-wrapper {
      height: 50px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      padding: 0 16px;
    }
    .email-input {
      background: #dadada;
    }
    .email-input input {
      border: none;
      background: transparent;
      font-family: 'Readex Pro', sans-serif;
      font-size: 12px;
      flex: 1;
      outline: none;
      color: #9fa6b2;
      width: 100%;
    }
  `]
})
export class LoginFormComponent {
  emailValue = signal('ziadah.app@gmail.com');
}