import { PDFDocument, rgb } from 'pdf-lib';

export async function generateChecklistPDF(): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]); // Letter size
  const { width, height } = page.getSize();

  // Colors
  const greenColor = rgb(74/255, 100/255, 78/255); // #4a644e
  const orangeColor = rgb(200/255, 105/255, 7/255); // #c86907
  const darkColor = rgb(0, 0, 0);
  const lightGray = rgb(0.95, 0.95, 0.95);

  let yPosition = height - 50;

  // Header
  page.drawRectangle({
    x: 0,
    y: yPosition - 40,
    width: width,
    height: 40,
    color: greenColor,
  });

  page.drawText('CHECKLIST GRATUITO', {
    x: 40,
    y: yPosition - 25,
    size: 24,
    color: rgb(1, 1, 1),
    font: await pdfDoc.embedFont('Helvetica-Bold'),
  });

  yPosition -= 80;

  // Title
  page.drawText('7 Erros que Destroem a Experiência do Paciente', {
    x: 40,
    y: yPosition,
    size: 18,
    color: orangeColor,
    font: await pdfDoc.embedFont('Helvetica-Bold'),
  });

  yPosition -= 40;

  // Subtitle
  page.drawText('Descubra os erros silenciosos que afastam pacientes da sua clínica', {
    x: 40,
    y: yPosition,
    size: 12,
    color: darkColor,
    font: await pdfDoc.embedFont('Helvetica'),
  });

  yPosition -= 30;

  // Content
  const items = [
    '1. Falta de personalização no atendimento',
    '2. Comunicação desorganizada e inconsistente',
    '3. Ambiente físico desagradável ou desorganizado',
    '4. Ausência de follow-up pós-atendimento',
    '5. Equipe desmotivada ou sem alinhamento',
    '6. Falta de transparência nos preços',
    '7. Não ouvir feedback dos pacientes',
  ];

  for (const item of items) {
    // Background
    page.drawRectangle({
      x: 40,
      y: yPosition - 25,
      width: width - 80,
      height: 25,
      color: lightGray,
    });

    // Checkbox
    page.drawRectangle({
      x: 50,
      y: yPosition - 20,
      width: 12,
      height: 12,
      color: rgb(1, 1, 1),
      borderColor: greenColor,
      borderWidth: 2,
    });

    // Text
    page.drawText(item, {
      x: 70,
      y: yPosition - 18,
      size: 11,
      color: darkColor,
      font: await pdfDoc.embedFont('Helvetica'),
    });

    yPosition -= 30;
  }

  yPosition -= 20;

  // Footer
  page.drawText('Implemente essas mudanças em menos de uma semana e veja a diferença!', {
    x: 40,
    y: yPosition,
    size: 11,
    color: greenColor,
    font: await pdfDoc.embedFont('Helvetica-Bold'),
  });

  yPosition -= 20;

  page.drawText('Qualquer dúvida, responda este e-mail ou entre em contato via WhatsApp.', {
    x: 40,
    y: yPosition,
    size: 10,
    color: darkColor,
    font: await pdfDoc.embedFont('Helvetica'),
  });

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
