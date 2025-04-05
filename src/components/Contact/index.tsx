import NewsLatterBox from "./NewsLatterBox";

const Contact = () => {
  return (
    <section
      id="contact"
      className="overflow-hidden bg-[#f4f4f4] py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-5 sm:gap-0 md:flex-row">
          <div className="flex w-full max-w-[635px] flex-col gap-8 px-1 sm:px-4">
            <p className="text-3xl font-bold text-[#575fd1] sm:text-[37px]">
              Ready to unlock your catalog?
            </p>

            <div className="flex flex-col gap-10 text-xl sm:text-2xl">
              <p className="font-bold">Request a personalized quote today!</p>
              <p className="font-medium">
                Enjoy quick response times and custom solutions tailored to your
                needs. Let us help you clear the way for your next big
                development!
              </p>
            </div>

            <div className="text-base font-medium">
              Email:{" "}
              <a href="mailto:hello@defineinc.io" className="text-[#575fd1]">
                hello@defineinc.io
              </a>
            </div>
          </div>

          <div className="w-full rounded-sm bg-white px-1 py-11 shadow-three sm:w-[700px] sm:px-8">
            <form className="w-full rounded-sm">
              <div className="flex flex-wrap">
                <div className="flex w-full flex-col justify-between px-4 sm:flex-row">
                  <div className="mb-3">
                    <label
                      htmlFor="name"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="name"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                    />
                  </div>
                </div>

                <div className="w-full px-4">
                  <div className="mb-3">
                    <label
                      htmlFor="email"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                    />
                  </div>
                </div>

                <div className="w-full px-4">
                  <div className="mb-3">
                    <label
                      htmlFor="subject"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your subject"
                      className="border-stroke w-full rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                    />
                  </div>
                </div>

                <div className="w-full px-4">
                  <div className="mb-3">
                    <label
                      htmlFor="message"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Enter your Message"
                      className="border-stroke w-full resize-none rounded-lg border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                    ></textarea>
                  </div>
                </div>
                <div className="w-full px-4">
                  <button className="rounded-lg bg-primary px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-primary/90 dark:shadow-submit-dark">
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
          {/* <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <NewsLatterBox />
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
