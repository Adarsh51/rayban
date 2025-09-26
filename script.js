Shery.imageEffect("#back", {style:5 , config:{"a":{"value":0.92,"range":[0,30]},"b":{"value":-0.98,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":2.167616832165943},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":true},"growSize":{"value":2.28,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.04,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":false},"maskVal":{"value":1.06,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":false},"onMouse":{"value":1},"noise_speed":{"value":1.6,"range":[0,10]},"metaball":{"value":0.2,"range":[0,2],"_gsap":{"id":3}},"discard_threshold":{"value":0.57,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.29,"range":[0,2]},"noise_scale":{"value":26.72,"range":[0,100]}} ,gooey:true})
var elems = document.querySelectorAll(".elem");

// Build per-element state
var states = Array.from(elems).map(function(elem){
    return {
        elem: elem,
        h1s: elem.querySelectorAll("h1"),
        index: 0,
        animating: false
    };
});

document.querySelector("#main").addEventListener("click", function(){
    states.forEach(function(state){
        if (state.animating) return;
        state.animating = true;

        var current = state.h1s[state.index];
        var nextIndex = (state.index + 1) % state.h1s.length;
        var next = state.h1s[nextIndex];

        var tl = gsap.timeline({
            defaults: { ease: "expo.inOut", duration: 1 },
            onComplete: function(){
                gsap.set(current, { top: "100%" });
                state.index = nextIndex;
                state.animating = false;
            }
        });

        tl.to(current, { top: "-=100%" }, 0)
          .to(next,    { top: "-=100%" }, 0);
    });
});



