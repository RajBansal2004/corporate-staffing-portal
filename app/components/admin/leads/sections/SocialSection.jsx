"use client";

export default function SocialSection({
    form,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Social Media
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        LinkedIn
                    </label>

                    <input
                        type="url"
                        name="linkedin"
                        value={form.linkedin}
                        onChange={onChange}
                        placeholder="https://linkedin.com/..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Facebook
                    </label>

                    <input
                        type="url"
                        name="facebook"
                        value={form.facebook}
                        onChange={onChange}
                        placeholder="https://facebook.com/..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Instagram
                    </label>

                    <input
                        type="url"
                        name="instagram"
                        value={form.instagram}
                        onChange={onChange}
                        placeholder="https://instagram.com/..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Twitter / X
                    </label>

                    <input
                        type="url"
                        name="twitter"
                        value={form.twitter}
                        onChange={onChange}
                        placeholder="https://x.com/..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

            </div>

        </div>
    );
}