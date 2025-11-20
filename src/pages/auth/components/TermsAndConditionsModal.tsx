import { Button, Modal, ScrollArea } from "@mantine/core";

interface TermsAndConditionsModalProps {
  opened: boolean;
  close: () => void;
}

const TermsAndConditionsModal = ({
  opened,
  close,
}: TermsAndConditionsModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={close}
      title="Terms and conditions"
      size={"md"}
    >
      <ScrollArea
        h={400}
        type="always"
        offsetScrollbars={"y"}
        className="p-4 border rounded-md border-white/10"
      >
        <div className="space-y-4 text-xs">
          <article>
            <h2 className="mb-1 font-semibold">1. Purpose of the Software</h2>
            <p>
              Possi (“the Software”) is a{" "}
              <strong>
                non-commercial, demonstration-only Point of Sale (POS) system
              </strong>{" "}
              created solely for portfolio, educational, and showcase purposes.
              The Software is{" "}
              <strong>not intended for commercial deployment</strong>, financial
              transactions, or real-world business operations.
            </p>
          </article>
          <article>
            <h2 className="mb-1 font-semibold">2. No Warranty</h2>
            <p>
              The Software is provided <strong>“as is”</strong>, without any
              warranties of any kind, whether express or implied, including but
              not limited to warranties of fitness for a particular purpose,
              reliability, accuracy, security, or performance. You acknowledge
              that the Software may contain bugs, incomplete features, or
              inaccuracies.
            </p>
          </article>

          <article>
            <h2 className="mb-1 font-semibold">3. No Liability</h2>
            <p>
              Under no circumstances shall the creator of Possi be held
              responsible or liable for any loss of data, financial loss,
              business interruption, security breaches, incorrect calculations,
              malfunctioning features, or any damages arising from the use or
              inability to use the Software. Use of the Software is entirely at
              your own risk.
            </p>
          </article>

          <article>
            <h2 className="mb-1 font-semibold">4. Non-Commercial Use Only</h2>
            <p>
              Possi may not be sold, distributed commercially, used to process
              real payments, or used in any commercial environment. You may
              view, test, or interact with the Software{" "}
              <strong>only for demonstration or educational purposes</strong>.
            </p>
          </article>

          <article>
            <h2 className="mb-1 font-semibold">5. Intellectual Property</h2>
            <p>
              All code, design elements, and assets within Possi remain the
              intellectual property of the creator unless otherwise indicated.
              Nothing in these terms grants a license to reuse or redistribute
              the Software.
            </p>
          </article>

          <article>
            <h2 className="mb-1 font-semibold">
              6. External Data &amp; Security
            </h2>
            <p>
              Possi does <strong>not</strong> guarantee secure handling of
              sensitive data. You should not enter real payment information,
              personally identifiable information, or confidential business
              data. All data entered should be considered dummy/test data only.
            </p>
          </article>

          <article>
            <h2 className="mb-1 font-semibold">7. Modifications</h2>
            <p>
              The creator may update, modify, or remove parts of the Software at
              any time without notice.
            </p>
          </article>

          <article>
            <h2 className="mb-1 font-semibold">8. Acceptance of These Terms</h2>
            <p>
              By accessing or interacting with Possi, you acknowledge that you
              have read, understood, and agree to these Terms and Conditions.
            </p>
          </article>
        </div>
      </ScrollArea>

      <div className="flex justify-between p-6 mt-5 -m-6 border-t border-white/10">
        <Button
          color="rgba(255, 255, 255, 1)"
          className="font-normal"
          onClick={close}
          variant="primary"
          type="button"
        >
          Sure, whatever..
        </Button>
      </div>
    </Modal>
  );
};

export default TermsAndConditionsModal;
