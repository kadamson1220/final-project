const pageContent = {
  home: `
<section class="page">

  <section class="hero">
    <img src="images/home-hero.jpg"/>
    <div class="overlay yellow"></div>

    <div class="hero-text">
      <h1>Header goes here</h1>
      <p class="pink">Less important text goes here</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat aliquid minus nemo sed est.</p>
      <button class="btn">Read More</button>
    </div>
  </section>

  <section class="quote">
    <p>
      ““Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo””
    </p>
    <h4>John Smith</h4>
  </section>
  <section class="events">
  <h2>UPCOMING EVENTS:</h2>

  <div class="event-list">

    <div class="event-item">
      <div class="event-date">06 JUN</div>
      <div>
        <h4>Sed et persipiatis unde omnis iste natus</h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
      </div>
    </div>

    <div class="event-item">
      <div class="event-date">30 JUL</div>
      <div>
        <h4>Sed et persipiatis unde omnis iste natus</h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
      </div>
    </div>

    <div class="event-item">
      <div class="event-date">30 AUG</div>
      <div>
        <h4>Sed et persipiatis unde omnis iste natus</h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
      </div>
    </div>

    <div class="event-item">
      <div class="event-date">23 NOV</div>
      <div>
        <h4>Sed et persipiatis unde omnis iste natus</h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
      </div>
    </div>

    <div class="event-item">
      <div class="event-date">23 DEC</div>
      <div>
        <h4>Sed et persipiatis unde omnis iste natus</h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
      </div>
    </div>

  </div>
</section>

</section>
`,

  about: `
<section class="page">

  <section class="hero">
    <img src="images/about.jpg"/>
    <div class="overlay yellow"></div>
  </section>

  <h2 class="section-title">OUR HISTORY:</h2>

  <p class="text">
    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
  </p>

</section>
`,

  gallery: `
<section class="page">

  <h2 class="section-title">GALLERY:</h2>

  <div class="gallery">

   <a href="#event1" class="gallery-item yellow">
  <img src="images/gallery/1.png"/>
</a>

<a href="#event2" class="gallery-item pink">
  <img src="images/gallery/2.jpeg"/>
</a>

<a href="#event3" class="gallery-item green">
  <img src="images/gallery/3.jpg"/>
</a>

<a href="#event4" class="gallery-item purple big">
  <img src="images/gallery/4.jpg"/>
</a>

<a href="#event5" class="gallery-item teal">
  <img src="images/gallery/5.png"/>
</a>

  </div>

</section>
`,

  blog: `
<section class="page">

  <h2 class="section-title">BLOG:</h2>

  <div class="blog">

    <div class="card">
  <div class="card-top">
    <div class="date">06 JUN</div>
    <img src="images/blog.jpg"/>
  </div>
  <h4>Sed et persipiatis unde omnis iste natus</h4>
  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
</div>

    <div class="card">
  <div class="card-top">
    <div class="date">06 JUN</div>
    <img src="images/blog.jpg"/>
  </div>
  <h4>Sed et persipiatis unde omnis iste natus</h4>
  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
</div>

   <div class="card">
  <div class="card-top">
    <div class="date">06 JUN</div>
    <img src="images/blog.jpg"/>
  </div>
  <h4>Sed et persipiatis unde omnis iste natus</h4>
  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
</div>

    <div class="card">
  <div class="card-top">
    <div class="date">06 JUN</div>
    <img src="images/blog.jpg"/>
  </div>
  <h4>Sed et persipiatis unde omnis iste natus</h4>
  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
</div>

  </div>

</section>
`,

  contact: `
<section class="page">

  <h2 class="section-title">CONTACT US:</h2>

  <div class="contact">

    <form>
      <input placeholder="Your name..."/>
      <input placeholder="Email Address..."/>
      <input placeholder="Company..."/>
      <textarea placeholder="Message..."></textarea>
      <button class="btn">SEND MESSAGE</button>
    </form>

    <img src="images/map.jpg"/>

  </div>

</section>
`,
  event1: `
<section class="page">

  <section class="event-hero">
    <img src="images/gallery/1.png"/>
    <div class="overlay yellow"></div>

    <div class="event-title">
      <h1>1.</h1>
      <span>food festival</span>
    </div>
  </section>

  <div class="event-text">
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
    <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
  </div>

</section>
`,

  event2: `
<section class="page">

  <section class="event-hero">
    <img src="images/gallery/2.jpeg"/>
    <div class="overlay pink"></div>

    <div class="event-title">
      <h1>2.</h1>
      <span>dee-jay</span>
    </div>
  </section>

  <div class="event-text">
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
    <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
  </div>

</section>
`,

  event3: `
<section class="page">

  <section class="event-hero">
    <img src="images/gallery/3.jpg"/>
    <div class="overlay green"></div>

    <div class="event-title">
      <h1>3.</h1>
      <span>speech</span>
    </div>
  </section>

  <div class="event-text">
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
    <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
  </div>

</section>
`,

  event4: `
<section class="page">

  <section class="event-hero">
    <img src="images/gallery/4.jpg"/>
    <div class="overlay purple"></div>

    <div class="event-title">
      <h1>4.</h1>
      <span>open foodfest</span>
    </div>
  </section>

  <div class="event-text">
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
    <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
  </div>

</section>
`,

  event5: `
<section class="page">

  <section class="event-hero">
    <img src="images/gallery/5.png"/>
    <div class="overlay teal"></div>

    <div class="event-title">
      <h1>5.</h1>
      <span>international</span>
    </div>
  </section>

  <div class="event-text">
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
    <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
  </div>

</section>
`,
};

export function changePage(pageID) {
  const app = document.querySelector("#app");
  app.innerHTML = pageContent[pageID] || "<h1>Page Not Found</h1>";
}
