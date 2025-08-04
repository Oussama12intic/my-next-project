import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
          
          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-lime-600">
              Your Health, Our Priority
            </h2>

            <p className="mt-4 text-gray-700 text-base sm:text-lg">
              Easily schedule appointments with trusted doctors near you. Choose your specialty, pick a time, and confirm your visit in just a few clicks.
            </p>

            <div className="mt-6">
              <Button className="w-full sm:w-auto bg-lime-600 hover:bg-lime-700 text-white text-sm sm:text-base">
                Explore Now
              </Button>
            </div>
          </div>

          
          
            <img
              src="/hero.png"
              alt="Doctor Illustration"
              
            />
          
        </div>
      </div>
    </section>
  )
}
