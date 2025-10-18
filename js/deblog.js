document.addEventListener("DOMContentLoaded", function() {
  // Fetch XML data
  fetch('data.xml')
      .then(response => response.text())
      .then(data => {
          // Parse XML data
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(data, "application/xml");

          // Extract data from XML
          const heroTitle = xmlDoc.querySelector('hero > title').textContent;
          const heroSubtitle = xmlDoc.querySelector('hero > subtitle').textContent;
          const author = xmlDoc.querySelector('hero > author').textContent;
          const date = xmlDoc.querySelector('hero > date').textContent;
          const views = xmlDoc.querySelector('hero > views').textContent;

          // Update HTML content
          document.getElementById('title').innerHTML = `
              <div class="label">${heroTitle}</div>
              <h2>${heroSubtitle}</h2>
              <ul>
                  <li>Tác giả <span>${author}</span></li>
                  <li>${date}</li>
                  <li>${views} Views</li>
              </ul>
          `;

          // Extract and update content paragraphs
          const contentNode = xmlDoc.querySelector('content');
          const paragraphs = contentNode.querySelectorAll('paragraph');

          paragraphs.forEach((paragraph, index) => {
              const paragraphText = paragraph.textContent;
              document.querySelector('.blog__details__text').innerHTML += `<p>${paragraphText}</p>`;
          });
      })
      .catch(error => console.error('Error fetching XML:', error));
});
