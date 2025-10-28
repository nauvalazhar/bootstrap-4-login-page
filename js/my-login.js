/******************************************
 * My Login
 *
 * Bootstrap 5 Login Page (Vanilla JS)
 *
 * @author          Muhamad Nauval Azhar
 * @uri 			https://nauval.in
 * @copyright       Copyright (c) 2018 Muhamad Nauval Azhar
 * @license         My Login is licensed under the MIT license.
 * @github          https://github.com/nauvalazhar/my-login
 * @version         2.0.0 (Bootstrap 5 + Vanilla JS)
 *
 * Help me to keep this project alive
 * https://www.buymeacoffee.com/mhdnauvalazhar
 *
 * Converted from jQuery to Vanilla JavaScript for Bootstrap 5 compatibility
 ******************************************/

'use strict';

document.addEventListener('DOMContentLoaded', function() {

	// author badge :)
	var author = document.createElement('div');
	author.style.cssText = 'position: fixed;bottom: 0;right: 20px;background-color: #fff;box-shadow: 0 4px 8px rgba(0,0,0,.05);border-radius: 3px 3px 0 0;font-size: 12px;padding: 5px 10px;';
	author.innerHTML = 'By <a href="https://twitter.com/mhdnauvalazhar">@mhdnauvalazhar</a> &nbsp;&bull;&nbsp; <a href="https://www.buymeacoffee.com/mhdnauvalazhar">Buy me a Coffee</a>';
	document.body.appendChild(author);

	// Password show/hide toggle
	var passwordInputs = document.querySelectorAll("input[type='password'][data-eye]");

	passwordInputs.forEach(function(input, i) {
		var id = 'eye-password-' + i;

		// Create wrapper div
		var wrapper = document.createElement('div');
		wrapper.id = id;
		wrapper.style.position = 'relative';

		// Wrap the input
		input.parentNode.insertBefore(wrapper, input);
		wrapper.appendChild(input);

		// Add padding to input
		input.style.paddingRight = '60px';

		// Create toggle button
		var toggleBtn = document.createElement('div');
		toggleBtn.innerHTML = 'Show';
		toggleBtn.className = 'btn btn-primary btn-sm';
		toggleBtn.id = 'passeye-toggle-' + i;
		toggleBtn.style.cssText = 'position: absolute;right: 10px;top: ' + ((input.offsetHeight / 2) - 12) + 'px;padding: 2px 7px;font-size: 12px;cursor: pointer;';

		// Create hidden input to store password
		var hiddenInput = document.createElement('input');
		hiddenInput.type = 'hidden';
		hiddenInput.id = 'passeye-' + i;

		// Insert toggle button and hidden input after the password input
		input.parentNode.insertBefore(toggleBtn, input.nextSibling);
		input.parentNode.insertBefore(hiddenInput, toggleBtn.nextSibling);

		// Clone invalid feedback if it exists
		var invalidFeedback = input.closest('.form-group').querySelector('.invalid-feedback');
		if (invalidFeedback) {
			var clonedFeedback = invalidFeedback.cloneNode(true);
			input.parentNode.insertBefore(clonedFeedback, toggleBtn);
		}

		// Update hidden input on keyup/paste
		input.addEventListener('keyup', function() {
			document.getElementById('passeye-' + i).value = this.value;
		});
		input.addEventListener('paste', function() {
			var self = this;
			setTimeout(function() {
				document.getElementById('passeye-' + i).value = self.value;
			}, 0);
		});

		// Toggle password visibility
		toggleBtn.addEventListener('click', function() {
			if (input.classList.contains('show')) {
				input.type = 'password';
				input.classList.remove('show');
				toggleBtn.classList.remove('btn-outline-primary');
				toggleBtn.innerHTML = 'Show';
			} else {
				input.type = 'text';
				input.value = document.getElementById('passeye-' + i).value;
				input.classList.add('show');
				toggleBtn.classList.add('btn-outline-primary');
				toggleBtn.innerHTML = 'Hide';
			}
		});
	});

	// Form validation
	var forms = document.querySelectorAll('.my-login-validation');
	forms.forEach(function(form) {
		form.addEventListener('submit', function(event) {
			if (form.checkValidity() === false) {
				event.preventDefault();
				event.stopPropagation();
			}
			form.classList.add('was-validated');
		});
	});
});
