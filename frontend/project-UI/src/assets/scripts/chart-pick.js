document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('#navList li');
  
    navItems.forEach(item => {
      item.addEventListener('click', function() {
        navItems.forEach(navItem => {
          navItem.classList.remove('selected');
        });
        
        this.classList.add('selected');
      });
    });
  });
  