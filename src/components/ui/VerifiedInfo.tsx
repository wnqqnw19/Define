import React from "react";

export default function VerifiedInfo() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:py-10 text-gray-800">
      <h2 className="mb-4 text-2xl font-semibold">
        Why We Ask for Verified Information
      </h2>
      <p className="mb-4">
        At Inception, we aim to create a secure, transparent, and trustworthy
        platform for buying and selling intellectual property (IP) rights. While
        we are a web3 platform, certain safeguards are necessary to protect both
        buyers and sellers. Here’s why providing verified information is
        important:
      </p>

      <ol className="mb-6 list-inside list-decimal space-y-4">
        <li>
          <strong>Accountability for IP Transactions:</strong> Intellectual
          property rights carry legal and financial responsibilities. By
          requiring a verified phone number, email address, and physical
          address, we ensure:
          <ul className="ml-4 mt-1 list-inside list-disc space-y-1">
            <li>
              You can be contacted if someone disputes your ownership or use of
              IP.
            </li>
            <li>
              We can help protect your rights if someone infringes on your IP.
            </li>
          </ul>
          <p className="mt-2">
            This accountability helps maintain a fair and reliable marketplace.
          </p>
        </li>
        <li>
          <strong>A Safer Community for Everyone:</strong> Verified contact
          details discourage fraudulent activity, creating a safer environment
          for legitimate buyers and sellers to engage in high-value
          transactions.
        </li>
        <li>
          <strong>Planning for Decentralized Solutions:</strong> While we
          currently use traditional verification methods, we are actively
          working on incorporating web3-native verification tools. These will
          reduce the need for traditional identifiers while preserving trust and
          security.
        </li>
      </ol>

      <h3 className="mb-2 text-xl font-semibold">
        How Your Information is Protected
      </h3>
      <p className="mb-4">
        We understand the importance of privacy and commit to protecting your
        personal information:
      </p>
      <ul className="mb-6 list-inside list-disc space-y-2">
        <li>
          <strong>Minimal Use:</strong> Your verified details are only used for
          essential purposes, such as dispute resolution or contacting you about
          your transactions.
        </li>
        <li>
          <strong>Secure Storage:</strong> All information is encrypted and
          stored securely. We will never share or sell your information.
        </li>
        <li>
          <strong>Future Transition to Web3:</strong> We are building toward
          decentralized identity solutions, such as blockchain-based
          verification methods, to give you more control over your data in the
          future.
        </li>
      </ul>

      <h3 className="mb-2 text-xl font-semibold">A Hybrid Approach to Trust</h3>
      <p>
        While all you need to start is your crypto wallet, full access to our
        platform for IP transactions requires verified information to ensure
        security and accountability. As we integrate web3 technologies, these
        processes will become even more seamless and privacy-focused.
      </p>
    </section>
  );
}
