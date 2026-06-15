export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-14">
      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          <div>
            <h3 className="text-xl font-bold">
              Workforce360
            </h3>

            <p className="mt-4 text-slate-400">
              End-to-End Human Capital,
              Recruitment, Staffing,
              Facility Management &
              Compliance Solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">
              Services
            </h4>

            <ul className="mt-4 space-y-2">
              <li>Recruitment</li>
              <li>Staffing</li>
              <li>Payroll</li>
              <li>Security</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">
              Quick Links
            </h4>

            <ul className="mt-4 space-y-2">
              <li>About</li>
              <li>Jobs</li>
              <li>Gallery</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">
              Contact
            </h4>

            <p className="mt-4">
              info@workforce360.com
            </p>

            <p>
              +91 9999999999
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}