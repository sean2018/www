// 左側table of contents	

let tocs = document.getElementById("toc");
if (tocs){
	for (let li of tocs.children){
		li.firstChild.addEventListener('click', function(e){
			//console.log(li.lastElementChild.style.display);
			if (li.lastElementChild.style.display === "none" || li.lastElementChild.style.display == false){
				for (let li2 of tocs.children) {
					li2.lastElementChild.style.display = "none";
					li2.firstChild.style.color = "gold";
				}
				li.lastElementChild.style.display = "block";
			}else{
				li.lastElementChild.style.display = "none";
			}
			e.target.style.color = "red";
			//e.target.style.listStyleType = "upper-roman";
			
		})
	} 
}


















