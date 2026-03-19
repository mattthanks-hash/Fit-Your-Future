import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function FitYourFutureLanding() {
  return (
    <div className="min-h-screen bg-white text-black p-6">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center py-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Fit Your Future
        </motion.h1>
        <p className="text-xl md:text-2xl mb-6">
          In-Home Personal Training for Busy Professionals
        </p>
        <p className="mb-8 text-gray-600">
          No gym. No commute. Just results.
          Designed specifically for busy professionals who don’t have time to waste but still want to look, feel, and perform their best.
        </p>
        <Button className="text-lg px-6 py-4">Claim Your Free Session</Button>
      </div>

      {/* Benefits Section */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 py-12">
        {[
          "No Gym Required",
          "Efficient 30–45 Min Workouts",
          "Flexible Around Your Schedule",
          "Private & Professional",
          "Stress-Free Fitness",
          "We Come To You",
        ].map((item, index) => (
          <Card key={index} className="rounded-2xl shadow">
            <CardContent className="p-6 text-center">
              <p className="text-lg font-semibold">{item}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* About Section */}
      <div className="max-w-3xl mx-auto text-center py-16">
        <h2 className="text-3xl font-bold mb-4">Why Fit Your Future?</h2>
        <p className="text-gray-600">
          We specialize in helping busy professionals stay consistent with fitness by eliminating the biggest barrier — time. Our in-home training is efficient, structured, and tailored to fit into your schedule without disrupting your day.
        </p>
      </div>

      {/* Offer Section */}
      <div className="max-w-4xl mx-auto py-16">
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-10 text-center">
            <h2 className="text-3xl font-bold mb-4">Start With a Free Session</h2>
            <p className="mb-6 text-gray-600">
              Includes a full fitness assessment, goal setting, and your first efficient workout — all designed to fit into your busy schedule.
            </p>
            <Button className="text-lg px-6 py-4">Book Your Free Assessment</Button>
          </CardContent>
        </Card>
      </div>

      {/* Testimonials Placeholder */}
      <div className="max-w-5xl mx-auto py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Client Results</h2>
        <p className="text-gray-600">
          "I finally stayed consistent because I didn’t have to go to the gym. Best decision I’ve made!"
        </p>
      </div>

      {/* Footer */}
      <div className="text-center py-10 border-t">
        <p className="mb-2 font-semibold">Fit Your Future</p>
        <p className="text-gray-600">Serving busy professionals in your local area</p>
        <p className="text-gray-600">Call/Text: (Your Number)</p>
      </div>
    </div>
  );
}
