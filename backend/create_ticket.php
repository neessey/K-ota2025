<?php
require_once "config.php";
require_once __DIR__ . "/libs/phpqrcode/qrlib.php";
require_once __DIR__ . "/libs/TCPDF/tcpdf.php";
require_once __DIR__ . "/libs/PHPMailer/src/PHPMailer.php";
require_once __DIR__ . "/libs/PHPMailer/src/SMTP.php";
require_once __DIR__ . "/libs/PHPMailer/src/Exception.php";

use PHPMailer\PHPMailer\PHPMailer;

$data = json_decode(file_get_contents("php://input"), true);
$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$type = trim($data["type"] ?? "Standard");

if (!$name || !$email) {
    echo json_encode(["error" => "Nom et email requis"]);
    exit;
}

$price = ($type === "VIP") ? 5000 : 3000;

$ticketId = "KOTA2025-" . strtoupper(substr(md5(uniqid()), 0, 6));

$qrPath = __DIR__ . "/qrcodes/" . $ticketId . ".png";
QRcode::png($ticketId, $qrPath, QR_ECLEVEL_H, 5);

$pdfPath = __DIR__ . "/tickets/" . $ticketId . ".pdf";

$pdf = new TCPDF('P', 'mm', 'A4', true, 'UTF-8');
$pdf->SetCreator('K-OTA Party 2025');
$pdf->SetAuthor('K-OTA Party');
$pdf->SetTitle('Ticket ' . $ticketId);
$pdf->SetMargins(10, 10, 10);
$pdf->SetAutoPageBreak(false);
$pdf->AddPage();

// Define colors based on ticket type
// Add background image (blurred)
$backgroundImage = __DIR__ . "/assets/background.jpg"; // Chemin de votre image

if (file_exists($backgroundImage)) {
    // L'image sera placée en arrière-plan avec une opacité
    $pdf->SetAlpha(0.15); // Opacité pour effet flou/transparent (ajustez entre 0.1 et 0.3)
    $pdf->Image($backgroundImage, 0, 0, 210, 297, '', '', '', false, 300, '', false, false, 0);
    $pdf->SetAlpha(1); // Restaurer l'opacité normale
}

// Define colors based on ticket type
if ($type === "VIP") {
    $bgColor = '#8B0000'; // Dark red for VIP
    $passColor = '#D4AF37'; // Gold
    $passText = 'PASS 5.000F<br>:VIP';
    $theme = 'SAKAMOTO';
} else {
    $bgColor = '#6B4423'; // Brown for Standard
    $passColor = '#8B4513';
    $passText = 'PASS 3.000F<br>:NORMAL';
    $theme = 'SPY';
}

// HTML content with improved design (TCPDF compatible)
$html = '
<style>
    body {
        font-family: helvetica;
    }
    table {
        border-collapse: collapse;
    }
    .border-box {
        border: 4px solid ' . $bgColor . ';
        padding: 10px;
    }
    .text-center {
        text-align: center;
    }
    .bold {
        font-weight: bold;
    }
</style>

<table width="100%" cellpadding="10" style="border: 4px solid ' . $bgColor . ';">
    <tr>
        <td style="text-align: center; padding: 20px;">
            <span style="font-size: 36px; font-weight: bold;">♛ K-OTA</span><br>
            <span style="font-size: 14px; font-style: italic; color: #666;">party</span>
        </td>
    </tr>
    
    <tr>
        <td style="text-align: center; padding: 15px;">
            <span style="font-size: 42px; font-weight: bold; color: ' . $bgColor . '; letter-spacing: 2px;">' . $theme . '</span>
        </td>
    </tr>
    
    <tr>
        <td style="text-align: center; padding: 10px;">
            <table width="250" align="center" style="background-color: ' . $passColor . '; border-radius: 8px;" cellpadding="15">
                <tr>
                    <td style="text-align: center; color: #FFFFFF; font-size: 22px; font-weight: bold; line-height: 1.4;">
                        ' . str_replace('<br>', '<br/>', $passText) . '
                    </td>
                </tr>
            </table>
        </td>
    </tr>
    
    <tr>
        <td style="padding: 20px;">
            <table width="100%" cellpadding="8" style="border: 2px dashed ' . $bgColor . '; background-color: #FFFFFF;">
                <tr>
                    <td style="font-size: 13px;">
                        <span style="font-weight: bold; color: ' . $bgColor . ';">TICKET ID:</span> ' . $ticketId . '
                    </td>
                </tr>
                <tr>
                    <td style="font-size: 13px;">
                        <span style="font-weight: bold; color: ' . $bgColor . ';">NOM:</span> ' . htmlspecialchars($name) . '
                    </td>
                </tr>
                <tr>
                    <td style="font-size: 13px;">
                        <span style="font-weight: bold; color: ' . $bgColor . ';">EMAIL:</span> ' . htmlspecialchars($email) . '
                    </td>
                </tr>
                <tr>
                    <td style="font-size: 13px;">
                        <span style="font-weight: bold; color: ' . $bgColor . ';">TYPE:</span> ' . $type . '
                    </td>
                </tr>
                <tr>
                    <td style="font-size: 13px;">
                        <span style="font-weight: bold; color: ' . $bgColor . ';">PRIX:</span> ' . number_format($price, 0, ',', ' ') . ' F CFA
                    </td>
                </tr>
            </table>
        </td>
    </tr>
    
    <tr>
        <td style="text-align: center; padding: 20px;">
            <img src="' . $qrPath . '" width="120" />
        </td>
    </tr>
    
    <tr>
        <td style="text-align: center; padding: 10px;">
            <span style="font-size: 18px; font-style: italic;"><i>Pour plus de details: </i></span><br>
            <span style="font-size: 26px; font-weight: bold; letter-spacing: 2px;">05 85 67 18 70</span>
        </td>
    </tr>
    
    <tr>
        <td style="text-align: center; padding: 15px; font-size: 9px; color: #666; font-style: italic;">
            Non remboursable sauf annulation officielle de l\'événement<br>
            Conservez ce billet pour l\'entrée | K-OTA Party 2025
        </td>
    </tr>
</table>
';


$pdf->writeHTML($html);
$pdf->Output($pdfPath, "F");

$stmt = $conn->prepare("INSERT INTO tickets (ticket_id, name, email, type, price) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssssi", $ticketId, $name, $email, $type, $price);
$stmt->execute();

$mail = new PHPMailer();
$mail->isSMTP();
$mail->Host = "smtp.gmail.com";
$mail->Port = 587;
$mail->SMTPAuth = true;
$mail->SMTPSecure = "tls";
$mail->Username = "TON_EMAIL@gmail.com";
$mail->Password = "MOT_DE_PASSE_APPLICATION";

$mail->setFrom("TON_EMAIL@gmail.com", "K-OTA 2025");
$mail->addAddress($email, $name);
$mail->Subject = "Ton Ticket K-OTA 2025";
$mail->Body = "Bonjour $name !\nVoici ton ticket K-OTA 2025.\nTicket ID : $ticketId";

$mail->addAttachment($pdfPath);

$mail->send();

echo json_encode(["success"=>true,"ticketId"=>$ticketId]);
