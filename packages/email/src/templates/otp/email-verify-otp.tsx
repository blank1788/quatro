import { Body, Container, Font, Head, Heading, Hr, Html, Section, Tailwind, Text } from "@react-email/components";

interface EmailProps {
  email: string;
  otp: string;
}

const VerifyEmailOtp = (props: EmailProps) => {
  const { email, otp } = props;
  return (
    <Html dir="ltr" lang="en">
      <Tailwind>
        <Head>
          <Font
            fallbackFontFamily="Helvetica"
            fontFamily="Oxanium"
            fontStyle="normal"
            fontWeight={400}
            webFont={{
              format: "woff2",
              url: "https://fonts.googleapis.com/css2?family=Oxanium:wght@400;600;700&display=swap",
            }}
          />
        </Head>
        <Body className="bg-mist-50 py-[40px] font-sans" style={{ fontFamily: "Oxanium, Helvetica, sans-serif" }}>
          <Container className="mx-auto max-w-[600px] rounded-[8px] border border-mist-200 bg-white px-[32px] py-[40px]">
            {/* Header */}
            <Section className="mb-[32px] text-center">
              <Heading className="m-0 mb-[8px] font-bold text-[24px] text-mist-900">Verify your email address</Heading>
              <Text className="m-0 text-[16px] text-mist-600">
                Use the verification code below to confirm your email address
              </Text>
            </Section>

            {/* Welcome Message */}
            <Section className="mb-[32px]">
              <Text className="m-0 mb-[16px] text-[16px] text-mist-700">
                We need to verify your email address to continue. Please use the code below to complete the verification
                process.
              </Text>
            </Section>

            {/* OTP Code Section */}
            <Section className="mb-[32px] text-center">
              <div className="inline-block rounded-[8px] border border-cyan-200 bg-cyan-50 px-[24px] py-[20px]">
                <Text className="m-0 font-bold text-[32px] text-cyan-900 tracking-[8px]">{otp}</Text>
              </div>
              <Text className="m-0 mt-[12px] text-[14px] text-mist-500">This code will expire in 10 minutes</Text>
            </Section>

            {/* Instructions */}
            <Section className="mb-[32px]">
              <Text className="m-0 mb-[16px] text-[16px] text-mist-700">
                Enter this code in the verification form to confirm your email address.
              </Text>
              <Text className="m-0 text-[16px] text-mist-700">
                If you didn't request this verification, you can safely ignore this email.
              </Text>
            </Section>

            <Hr className="my-[32px] border-mist-200" />

            {/* Footer */}
            <Section>
              <Text className="m-0 text-center text-[14px] text-mist-500">This email was sent to {email}</Text>
              <Text className="m-0 mt-[8px] text-center text-[14px] text-mist-500">
                © 2026 Quatro. All rights reserved.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default VerifyEmailOtp;
