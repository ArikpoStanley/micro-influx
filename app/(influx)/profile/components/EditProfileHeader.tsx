import Image from "next/image";

export default function EditProfileHeader() {
  return (
    <div className="">
      <div className="relative w-full minDesktop:-ml-0 minDesktop:h-[174px]">
        <div className='m-0 h-[174px] w-full bg-[url("/images/profile-page-bg.png")] bg-cover minDesktop:rounded-t-xl'></div>
        <div className="absolute left-6 top-1/2 rounded-full border-4 border-white">
          <Image
            height={160}
            width={160}
            src="/images/olivia-dp.png"
            alt="Olivia Profile display"
            className="relative h-[6.25rem] w-[6.25rem] rounded-full minDesktop:h-[10rem] minDesktop:w-[10rem]"
          />

          <div className="cursor pointer absolute bottom-1 right-0 h-8 w-8 place-items-center rounded-full border-2 border-white bg-primary p-1 lg:bottom-3 lg:right-2">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.4204 1.51159C12.6866 1.24002 13.004 1.02391 13.3543 0.875765C13.7046 0.727616 14.0808 0.650364 14.4611 0.648473C14.8414 0.646582 15.2183 0.72009 15.57 0.864748C15.9218 1.00941 16.2413 1.22235 16.5103 1.49126C16.7792 1.76017 16.9922 2.07972 17.1369 2.43143C17.2816 2.78315 17.3551 3.16006 17.3533 3.54037C17.3514 3.92068 17.2742 4.29686 17.1261 4.64715C16.978 4.99744 16.7619 5.3149 16.4904 5.58118L15.572 6.50118L11.5012 2.43034L12.4199 1.51117L12.4204 1.51159ZM10.7649 3.16784L2.35035 11.5833C2.03292 11.9007 1.80669 12.2976 1.69535 12.7324L0.684104 16.6845C0.66179 16.7721 0.662633 16.8639 0.68655 16.951C0.710466 17.0381 0.756634 17.1175 0.820517 17.1814C0.884401 17.2453 0.963803 17.2915 1.05092 17.3154C1.13805 17.3393 1.22989 17.3402 1.31744 17.3178L5.27035 16.3078C5.70552 16.1967 6.10275 15.9704 6.42035 15.6528L14.8349 7.23701L10.7649 3.16784Z"
                fill="#E7F5FF"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
