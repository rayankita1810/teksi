export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-4 text-center py-12">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold mb-4">Love to hear from you</h1>
      <h3 className="text-md text-gray-600 mb-6">
        Have a question or need assistance? Contact TEKSI using the information
        below.
      </h3>

      {/* Contact Form Section */}
      <div className="flex flex-col md:flex-row items-center justify-center bg-gray-100 rounded-xl p-2">
        <div className="md:w-1/2 md:pl-8">
          <div className="px-2 md:px-12">
            <p className="text-2xl font-bold text-gray-900 md:text-3xl">
              Get in touch
            </p>
            <p className="mt-4 text-md text-gray-600">
              Our friendly team would love to hear from you.
            </p>
            <form action="" className="mt-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  id="first_name"
                  placeholder="First Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  id="last_name"
                  placeholder="Last Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                />
              </div>
              <input
                type="email"
                id="email"
                placeholder="Email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              />
              <input
                type="tel"
                id="phone_number"
                placeholder="Phone number"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              />
              <textarea
                id="message"
                placeholder="Leave us a message"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                className="w-full rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
        <div className="md:w-1/2 p-4">
          <img
            alt="Contact us"
            className="rounded-xl"
            src="https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&h=800&q=80"
          />
        </div>
      </div>

      {/* Location Section */}
      <hr className="mt-10" />
      <div className="font-googleSans">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="py-20">
            <div className="grid grid-cols-1 gap-x-20 gap-y-8 lg:grid-cols-2">
              <div className="space-y-4">
                <p className="w-full text-4xl font-bold text-gray-900">
                  Our Office
                </p>
                <p className="w-full text-lg text-gray-600">
                  Find us at this location
                </p>
              </div>
              <div className="space-y-4 divide-y-2">
                <div className="flex flex-col space-y-2 pt-4 first:pt-0 lg:w-full">
                  <p className="w-full text-xl font-semibold  text-gray-900">
                    Hyderabad office
                  </p>
                  <p className="w-full text-base  text-gray-600">
                    Mon-Sat 9am to 5pm.
                  </p>
                  <p className="text-sm font-semibold text-gray-600">
                    Plot No 58, Raidurg, Nowkhalsa, Gachibowli, Hyderabad,
                    Telangana, India, 500008
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="mt-6" />
    </div>
  );
}
