    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        e.preventDefault();
        const id = a.getAttribute('href').slice(1);
        const target = id?document.getElementById(id):document.documentElement;
        if(target) target.scrollIntoView({behavior:'smooth'});
      });
    });