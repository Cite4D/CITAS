import React from 'react';
import { useConference } from '../context/ConferenceContext';

export const ConferenceMain: React.FC = () => {
  const { config } = useConference();

  return (
    <article className="space-y-12 max-w-4xl mx-auto py-6">
      {/* I. PAPER SUBMISSION GUIDELINES */}
      <section id="submission" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-dlsu-900 border-b-2 border-dlsu-800 pb-2 uppercase tracking-wide">
          Paper Submission Guidelines
        </h2>

        <div className="space-y-4 text-slate-900 text-base sm:text-lg leading-relaxed max-w-[65ch] text-pretty">
          <p>{config.submissionGuidelines.summary}</p>

          <p>
            <strong>Formatting Format: </strong>
            Authors intending to submit should follow the <strong>two-column ACL format (A4 size)</strong> and may consist of up to <strong>six (6) pages</strong> of content for <strong>Paper Submissions</strong> or <strong>two (2) pages</strong> of content for <strong>Extended Abstract submissions</strong>, excluding references and appendices.
          </p>

          <div className="p-4 bg-slate-50 border border-slate-300 space-y-2 text-sm sm:text-base">
            <div className="font-bold text-slate-900">Official Manuscript Templates:</div>
            <ul className="list-disc list-inside space-y-1 text-slate-800">
              <li>
                <strong>LaTeX Template: </strong>
                <a
                  href={config.submissionGuidelines.templateLatexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dlsu-800 font-bold underline hover:text-dlsu-900 break-all"
                >
                  {config.submissionGuidelines.templateLatexUrl}
                </a>
              </li>
              <li>
                <strong>Microsoft Word (.docx) Template: </strong>
                <a
                  href={config.submissionGuidelines.templateDocxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dlsu-800 font-bold underline hover:text-dlsu-900 break-all"
                >
                  {config.submissionGuidelines.templateDocxUrl}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900">Submission Policy:</h3>
            <ul className="list-disc list-outside ml-6 space-y-1.5 text-slate-900 text-base leading-relaxed text-pretty">
              {config.submissionGuidelines.blindReviewRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 border border-slate-300 bg-slate-50 space-y-2 max-w-[68ch]">
            <p className="text-base text-slate-900">
              <strong>Note</strong>: Ensure you follow these guidelines before submitting your work.
            </p>
          </div>

          <div className="p-4 border border-slate-300 bg-slate-50 space-y-2 max-w-[68ch]">
            <h3 className="text-lg font-bold text-slate-900">Online Submission Form:</h3>
            <p className="text-base text-slate-900">
              Papers must be submitted online through the official conference submission form:
            </p>
            <div className="pt-1">
              <a
                href={config.submissionGuidelines.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-dlsu-900 hover:text-black underline inline-block"
              >
                &rarr; Submit Paper (Google Form)
              </a>
            </div>
            <div className="text-xs font-mono text-slate-600 break-all pt-1">
              Direct Link: {config.submissionGuidelines.portalUrl}
            </div>
          </div>
        </div>
      </section>

      {/* II. CALL FOR PAPERS & TOPICS OF INTEREST */}
      <section id="scope" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-dlsu-900 border-b-2 border-dlsu-800 pb-2 uppercase tracking-wide">
          Topics of Interest
        </h2>

        <p className="text-slate-900 text-base sm:text-lg leading-relaxed max-w-[65ch] text-pretty">
          CITAS 2027 invites researchers, educators, and industry professionals to share original work. Topics of interest include, but are not limited to:
        </p>

        <div className="border border-slate-300 p-5 bg-slate-50 max-w-[68ch]">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 list-disc list-inside text-base text-slate-900">
            {config.topics.map((t, idx) => (
              <li key={idx} className="leading-snug">
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROGRAM SCHEDULE (embedded, auto-updating published Google Doc) */}
      {config.scheduleEmbedUrl && (
        <section id="program" className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-dlsu-900 border-b-2 border-dlsu-800 pb-2 uppercase tracking-wide">
            Program Schedule
          </h2>

          {/* Full-bleed on phones so the embedded doc gets every pixel of width */}
          <div className="-mx-4 sm:mx-0 border-y sm:border border-slate-400 bg-white">
            <iframe
              src={`${config.scheduleEmbedUrl}?embedded=true`}
              title="CITAS 2027 Program Schedule"
              loading="lazy"
              className="block w-full h-[640px] sm:h-[800px] border-0"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-slate-700">
            <a
              href={config.scheduleEmbedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-center bg-dlsu-800 text-white font-sans font-bold px-4 py-2.5 hover:bg-dlsu-900 transition-colors"
            >
              Open Full Schedule in New Tab &rarr;
            </a>
            <span>The schedule is subject to change.</span>
          </div>
        </section>
      )}

      {/* III. ORGANIZING COMMITTEE */}
      <section id="committee" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-dlsu-900 border-b-2 border-dlsu-800 pb-2 uppercase tracking-wide">
          Organizing Committee
        </h2>

        <div className="space-y-8 max-w-[68ch]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-400 text-sm sm:text-base">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-400">
                  <th className="p-2.5 border-r border-slate-400 font-bold text-slate-900">Role</th>
                  <th className="p-2.5 border-r border-slate-400 font-bold text-slate-900">Name</th>
                  <th className="p-2.5 font-bold text-slate-900">Affiliation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300">
                {config.committeeLeadership.map((person, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 border-r border-slate-300 text-slate-700">{person.role}</td>
                    <td className="p-2.5 border-r border-slate-300 font-bold text-slate-900">{person.name}</td>
                    <td className="p-2.5 text-slate-800">{person.affiliation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900">Program Committee Members</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-400 text-sm sm:text-base">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-400">
                    <th className="p-2.5 border-r border-slate-400 font-bold text-slate-900">Name</th>
                    <th className="p-2.5 font-bold text-slate-900">Affiliation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300">
                  {config.committeeMembers.map((person, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-2.5 border-r border-slate-300 font-bold text-slate-900">{person.name}</td>
                      <td className="p-2.5 text-slate-800">{person.affiliation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900">Student Committee Members</h3>
            <ul className="list-disc list-outside ml-6 space-y-1 text-slate-900 text-base">
              {config.studentCommittee.map((name, idx) => (
                <li key={idx}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* IV. REGISTRATION FEES */}
      <section id="registration" className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-dlsu-900 border-b-2 border-dlsu-800 pb-2 uppercase tracking-wide">
          Registration Fees
        </h2>

        <div className="overflow-x-auto max-w-[68ch]">
          <table className="w-full text-left border-collapse border border-slate-400 text-base sm:text-lg">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-400">
                <th className="p-3 border-r border-slate-400 font-bold text-slate-900">
                  Participant Type
                </th>
                <th className="p-3 border-r border-slate-400 font-bold text-slate-900 w-44">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              {config.registrationFees.map((fee, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="p-3 border-r border-slate-300 font-bold text-slate-900">
                    {fee.participantType}
                  </td>
                  <td className="p-3 border-r border-slate-300 font-bold text-dlsu-900 font-mono">
                    {fee.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* V. VENUE */}
      <section id="venue" className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-dlsu-900 border-b-2 border-dlsu-800 pb-2 uppercase tracking-wide">
          Venue
        </h2>

        <p className="text-slate-900 text-base sm:text-lg leading-relaxed max-w-[65ch]">
          {config.venueDetailed}
        </p>
      </section>

      {/* VI. INQUIRIES & CONTACT PERSON */}
      <section id="contact" className="space-y-4 border-t-2 border-slate-300 pt-6">
        <h2 className="text-xl font-bold text-slate-900 uppercase">
          Conference Inquiries & Secretariat
        </h2>

        <div className="text-slate-900 text-base leading-relaxed space-y-1 max-w-[65ch]">
          <p><strong>Contact Person: </strong>{config.contactPerson.name}</p>
          <p>{config.contactPerson.title}</p>
          <p>{config.contactPerson.department}</p>
          <p>{config.contactPerson.institution}</p>
          <p><strong>Contact Number: </strong>{config.contactPerson.phone}</p>
          <p><strong>Email: </strong>{config.contactPerson.email}</p>
        </div>
      </section>
    </article>
  );
};
