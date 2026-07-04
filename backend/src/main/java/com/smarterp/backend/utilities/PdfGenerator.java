package com.smarterp.backend.utilities;

import com.itextpdf.kernel.pdf.*;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.smarterp.backend.entities.Voucher;

import java.io.FileOutputStream;

public class PdfGenerator {
    public static void generateInvoice(Voucher voucher) throws Exception {
        String dest = "Invoice_" + voucher.getId() + ".pdf";
        PdfWriter writer = new PdfWriter(new FileOutputStream(dest));
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf);

        document.add(new Paragraph("GST Invoice"));
        document.add(new Paragraph("Voucher ID: " + voucher.getId()));
        document.add(new Paragraph("Amount: " + voucher.getAmount()));
        
        document.close();
    }
}