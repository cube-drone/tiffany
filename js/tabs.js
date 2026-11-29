// Simple tabs: the part of the URL after "#" picks which <section class="tab"> is shown.
// e.g. tiffanythoreson.net/#vfx shows <section class="tab" data-tab="vfx">.
// No "#" (or an unknown one) shows the first tab.

function showTab(){
    var sections = document.querySelectorAll('section.tab');
    var wanted = location.hash.slice(1);

    // fall back to the first tab if the hash doesn't match any section
    if(!document.querySelector('section.tab[data-tab="' + wanted + '"]')){
        wanted = sections[0].dataset.tab;
    }

    sections.forEach(function(section){
        var isActive = section.dataset.tab === wanted;
        section.hidden = !isActive;

        // stop any playing reel when its tab is hidden
        if(!isActive){
            section.querySelectorAll('video').forEach(function(video){ video.pause(); });
        }
    });

    document.querySelectorAll('#tabs a').forEach(function(link){
        link.classList.toggle('active', link.getAttribute('href') === '#' + wanted);
    });
}

document.addEventListener('DOMContentLoaded', showTab);
window.addEventListener('hashchange', showTab);
