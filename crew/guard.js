/* Stops the crew app being loaded inside another site's frame (clickjacking). */
if (window.top !== window.self) { try { window.top.location = window.self.location; } catch (e) { document.documentElement.innerHTML = ''; } }
