// AJAX Transporter
function sysAJAX(inUrl,inData){
	return	$.ajax({type:"POST", url: inUrl, data: inData, cache:false,timeout:0, success:function(feed){},error:function(XMLHttpRequest,textStatus,errorThrown){}});
}

// Vidw Image
function viewImage(sub){
	// Get image 
	var imgSrc = $('#store-img-'+sub).attr('src');

	// Set the src of the image inside your modal
  	$('#preview-img').attr('src', imgSrc);
  
  	// Show your Bootstrap/CSS modal (adjust selector/method to match your modal setup)
  	$('#img-preview-modal').modal('show');
}

// Send Message
function sendMessage(){
	// Create Variables
	var visitor=$('#visitor').val();
	var phone=$('#visitor-phone').val();
	var purpose=$('#visitor-purpose').val();

	// Validate
	if(!visitor){
		$('#visitor-alert').html('<i class="bi bi-exclamation-circle"></i> Please enter your name');
		$('#visitor-alert').attr('class',"alert alert-warning");
		$('#visitor-alert').show();
	}else if(!phone){
		$('#visitor-alert').html('<i class="bi bi-exclamation-circle"></i> Please enter your phone number');
		$('#visitor-alert').attr('class',"alert alert-warning");
		$('#visitor-alert').show();
	}else if(purpose=='Select Option'){
		$('#visitor-alert').html('<i class="bi bi-exclamation-circle"></i> Please select purpose');
		$('#visitor-alert').attr('class',"alert alert-warning");
		$('#visitor-alert').show();
	}else{
		// Disable Send Button
		$('#sendBtn').attr('disabled',true);

		// Hide Control
		$('#visitor-alert').hide();

		// Make AJAX Call
		var myData={visitor:visitor,phone:phone,purpose:purpose}
	    var myUrl="/send-message.php";
	    var output=sysAJAX(myUrl,myData);
	    output.success(function(feed){
			var resp=$.parseJSON(feed);
			if(resp.message=='2'){
				// Enable Control
				$('#sendBtn').attr('disabled',false);

				$('#visitor-alert').html(resp.icon+' '+resp.msg);
				$('#visitor-alert').attr('class',"alert alert-success");
				$('#visitor-alert').show();
			}else if(resp.message=='0'){
				// Enable Control
				$('#sendBtn').attr('disabled',false);

				$('#visitor-alert').html(resp.icon+' '+resp.msg);
				$('#visitor-alert').attr('class',"alert alert-danger");
				$('#visitor-alert').show();
			}else{console.log('response',feed);} 
	    });
	    output.error(function(XMLHttpRequest,textStatus,errorThrown){
			if(XMLHttpRequest.readyState==4 || XMLHttpRequest.readyState==0){
				$('#visitor-alert').html('<i class="bi bi-server"></i> Server Connection Lost');
				$('#visitor-alert').attr('class',"alert alert-danger");
				$('#visitor-alert').show();
			}else{
				$('#visitor-alert').html('<i class="bi bi-server"></i> Server Connection Lost');
				$('#visitor-alert').attr('class',"alert alert-danger");
				$('#visitor-alert').show();
			}

			// Enable Control
			$('#sendBtn').attr('disabled',false);
		});
	}

	return false;
};

const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

$(document).ready(function(){
  const $track = $('.scroll-track');
  const $fadeLeft = $('.fade-left');
  const $fadeRight = $('.fade-right');

  // Init Slick
  $track.slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 6000,
    cssEase: 'linear',
    infinite: true,
    arrows: false,
    dots: false,
    variableWidth: true
  });
});

AOS.init({
  duration: 800,
  once: true,
  offset: 50,
});







