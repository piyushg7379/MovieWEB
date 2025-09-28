import React from 'react'

function ContactAbt() {
  return (
    <div className='h-[35vh] text-white mb-10 '>
        <div className=' h-[30vh] flex justify-between items-center text-white pl-10 pr-20'>
            <div className='text-zinc-400 '>
            <h4 className='font-medium text-[17px] text-white mb-5'>Company</h4>
            <div className=' pb-2'>About us</div>
            <div className=' '>Careers</div>
        </div>
        <div  className='text-zinc-400'>
            <h4 className='font-medium text-[17px] text-white mb-5'>View Websites in</h4>
            <div className=''>
                <i className="ri-check-line"></i>
                English
            </div>
           
        </div>
         <div className='text-zinc-400'>
                <h4 className='font-medium text-[17px] text-white mb-5'>Need Help?</h4>
                <div>
                    Visit help center
                </div>
                <div>
                    Share Feedback
                </div>
            </div>

            <div>
                <h4 className='font-medium text-[17px] text-white mb-5'>Connect with Us</h4>
                <ul className='text-2xl flex gap-8'>
                    
                <i className="ri-facebook-circle-fill"></i>
                <i className="ri-twitter-x-line"></i>
                
                </ul>
            </div>

        </div>
        <div className='flex justify-between pl-10 pr-20 text-zinc-500 text-[2.1vh] font-normal '>
            <div>
                <p>© 2025 STAR. All Rights Reserved.</p>
                <ul className='flex gap-4'>
                    <a href="">Terms of Use</a>
                <a href="">Privacy Policy</a>
                <a href="">FAQ</a>
                </ul>
            </div>

            <div className='flex gap-3' >
                <img className='w-[120px] h-[40px] ' src="google-playstore.webp" alt="" />
                    <img className='w-[120px] h-[40px] ' src="ios-appstore.webp" alt="" />
            </div>
        </div>
            
    </div>
  )
}

export default ContactAbt