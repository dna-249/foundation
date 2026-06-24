815  2026-05-23 23:08:30 certbot --version && systemctl is-active nginx || systemctl is-active apache2
  816  2026-05-23 23:08:57 pm2 list && netstat -tlnp | grep ':443'
  817  2026-05-23 23:09:31 netstat -tlnp | grep -E ':80|:443|:3000|:8080'
  818  2026-05-23 23:09:57 certbot certificates
  819  2026-05-23 23:10:20 certbot --apache -d gookway.com -d api.gookway.com
  820  2026-05-23 23:10:44 apachectl stop
  821  2026-05-23 23:11:07 apachectl start
  822  2026-05-23 23:11:15 certbot certonly --webroot -w /home/gookway/public_html -d gookway.com -d api.gookway.com
  823  2026-05-23 23:12:01 ls /home/
  824  2026-05-23 23:12:25 ls /home/hedreg/public_html/
  825  2026-05-23 23:13:58 certbot certonly --webroot -w /home/hedreg/public_html -d gookway.com -d api.gookway.com
  826  2026-05-23 23:17:00 grep -r "api.gookway.com" /etc/apache2/ --include="*.conf" -l
  827  2026-05-23 23:17:18 grep -A 20 "api.gookway.com" /etc/apache2/conf/httpd.conf
  828  2026-05-23 23:17:41 /usr/local/cpanel/bin/checkallsslcerts --verbose 2>&1 | grep -A5 "gookway"
  829  2026-05-23 23:18:01 openssl x509 -in /var/cpanel/ssl/apache_tls/api.gookway.com/combined -text -noout 2>&1 |grep -E "Issuer|Not Before|Not After|Subject"
  830  2026-05-23 23:18:24 certbot certonly --manual --preferred-challenges dns -d api.gookway.com
  831  2026-05-23 23:27:40 cp /etc/letsencrypt/live/api.gookway.com/fullchain.pem /var/cpanel/ssl/apache_tls/api.gookway.com/combined
  832  2026-05-23 23:27:44 cp /etc/letsencrypt/live/api.gookway.com/privkey.pem /var/cpanel/ssl/apache_tls/api.gookway.com/privkey
  833  2026-05-23 23:28:07 y
  834  2026-05-23 23:28:07 cp /etc/letsencrypt/live/api.gookway.com/privkey.pem /var/cpanel/ssl/apache_tls/api.gookway.com/privkey
  835  2026-05-23 23:28:29 apachectl restart
  836  2026-05-23 23:28:54 openssl x509 -in /var/cpanel/ssl/apache_tls/api.gookway.com/combined -text -noout 2>&1 |grep -E "Issuer|Not After"
  837  2026-05-23 23:29:15 ls -la /var/cpanel/ssl/apache_tls/api.gookway.com/
  838  2026-05-23 23:29:36 \cp /etc/letsencrypt/live/api.gookway.com/fullchain.pem /var/cpanel/ssl/apache_tls/api.gookway.com/combined
  839  2026-05-23 23:29:36 openssl x509 -in /var/cpanel/ssl/apache_tls/api.gookway.com/combined -text -noout 2>&1 |grep "Issuer"
  840  2026-05-23 23:30:03 apachectl restart && echo "Done"
  841  2026-05-23 23:30:33 openssl s_client -connect api.gookway.com:443 -servername api.gookway.com 2>&1 | grep -E"issuer|verify"
  842  2026-05-23 23:32:28 ls /home/buyenergy/public_html/api.gookway.com/
  843  2026-05-23 23:32:48 systemctl status php-fpm 2>/dev/null || /opt/cpanel/ea-php81/root/usr/sbin/php-fpm --version
  844  2026-05-23 23:33:05 systemctl status ea-php81-php-fpm
  845  2026-05-23 23:33:48 firewall-cmd --list-all 2>/dev/null || iptables -L INPUT -n | grep -E "443|ACCEPT|DROP"
  846  2026-05-23 23:34:13 curl -Ik https://api.gookway.com/api/products 2>&1 | head -20
  847  2026-05-23 23:34:36 curl -Ik https://127.0.0.1 --resolve api.gookway.com:443:127.0.0.1 2>&1 | head -20]
  848  2026-05-23 23:35:07 [200~curl -Ik --resolve api.gookway.com:443:127.0.0.1 https://api.gookway.com/api/products 2>&1 | head -20~
  849  2026-05-23 23:35:29 curl -vk https://127.0.0.1:443 2>&1 | head -30
  850  2026-05-23 23:35:50 tail -50 /etc/apache2/logs/error_log
  851  2026-05-23 23:36:16 cat /etc/letsencrypt/live/api.gookway.com/fullchain.pem /etc/letsencrypt/live/api.gookway.com/privkey.pem > /var/cpanel/ssl/apache_tls/api.gookway.com/combined
  852  2026-05-23 23:36:16 apachectl restart && echo "Done"
  853  2026-05-23 23:36:35 curl -vk https://127.0.0.1:443 2>&1 | head -20
  854  2026-05-23 23:38:23 cat /home/buyenergy/public_html/api.gookway.com/config/cors.php
  855  2026-05-23 23:38:57 cat /home/buyenergy/public_html/api.gookway.com/public/.htaccess
  856  2026-05-23 23:39:53 sed -i 's/ea-php82/ea-php81/g' /home/buyenergy/public_html/api.gookway.com/public/.htaccess
  857  2026-05-23 23:40:40 grep "DocumentRoot.*api.gookway" /etc/apache2/conf/httpd.conf
  858  2026-05-23 23:42:16 apachectl restart && echo "Done"
  859  2026-05-23 23:42:34 curl -sk https://api.gookway.com/api/products | head -50
  860  2026-05-23 23:43:02 mkdir -p /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/
  861  2026-05-23 23:43:02 mkdir -p /etc/apache2/conf.d/userdata/std/2_4/buyenergy/api.gookway.com/
  862  2026-05-23 23:43:02 cat > /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf << 'EOF'
  863  2026-05-24 16:32:06 DocumentRoot /home/buyenergy/public_html/api.gookway.com/public
  864  2026-05-24 16:32:06 <Directory /home/buyenergy/public_html/api.gookway.com/public>
  865  2026-05-24 16:32:06     AllowOverride All
  866  2026-05-24 16:32:06     Require all granted
  867  2026-05-24 16:32:06 </Directory>
  868  2026-05-24 16:32:06 EOF
  869  2026-05-23 23:43:02 cp /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf    /etc/apache2/conf.d/userdata/std/2_4/buyenergy/api.gookway.com/docroot.conf
  870  2026-05-23 23:43:02 /usr/local/cpanel/bin/apache_conf_distiller --update
  871  2026-05-23 23:43:02 apachectl restart && echo "Done"
  872  2026-05-23 23:43:32 curl -sk https://api.gookway.com/api/products | head -50
  873  2026-05-23 23:43:56 grep -A2 "userdata.*api.gookway" /etc/apache2/conf/httpd.conf
  874  2026-05-23 23:44:38 sed -i 's|# Include "/etc/apache2/conf.d/userdata/std/2_4/buyenergy/api.gookway.com/\*.conf"|Include "/etc/apache2/conf.d/userdata/std/2_4/buyenergy/api.gookway.com/*.conf"|g' /etc/apache2/conf/httpd.conf
  875  2026-05-23 23:44:38 sed -i 's|# Include "/etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/\*.conf"|Include "/etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/*.conf"|g' /etc/apache2/conf/httpd.conf
  876  2026-05-23 23:44:38 apachectl restart && echo "Done"
  877  2026-05-23 23:44:59 curl -sk https://api.gookway.com/api/products | head -50
  878  2026-05-23 23:45:22 curl -sk https://api.gookway.com/api/products -H "Accept: application/json" | head -50
  879  2026-05-23 23:45:49 ls /home/buyenergy/public_html/api.gookway.com/public/index.php
  880  2026-05-23 23:46:13 cat /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf
  881  2026-05-23 23:46:42 cat >> /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf << 'EOF'
  882  2026-05-24 16:32:06 <FilesMatch "\.php$">
  883  2026-05-24 16:32:06     SetHandler "proxy:unix:/opt/cpanel/ea-php81/root/usr/var/run/php-fpm/1c0199298d72d2b7bf72a8c24b021e2803c1d9f0.sock|fcgi://api.gookway.com"
  884  2026-05-24 16:32:06 </FilesMatch>
  885  2026-05-24 16:32:06 EOF
  886  2026-05-23 23:46:42 cp /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf    /etc/apache2/conf.d/userdata/std/2_4/buyenergy/api.gookway.com/docroot.conf
  887  2026-05-23 23:47:02 apachectl restart && curl -sk https://api.gookway.com/api/products | head -50
  888  2026-05-23 23:47:27 grep -r "api.gookway" /opt/cpanel/ea-php81/root/etc/php-fpm.d/
  889  2026-05-23 23:47:50 sed -i 's|php_admin_value\[doc_root\] = "/home/buyenergy/public_html/api.gookway.com"|php_admin_value[doc_root] = "/home/buyenergy/public_html/api.gookway.com/public"|' /opt/cpanel/ea-php81/root/etc/php-fpm.d/api.gookway.com.conf
  890  2026-05-23 23:47:50 systemctl restart ea-php81-php-fpm
  891  2026-05-23 23:47:50 apachectl restart && curl -sk https://api.gookway.com/api/products | head -50
  892  2026-05-23 23:48:16 /scripts/php_set_handler buyenergy api.gookway.com ea-php82 2>/dev/null || echo "trying alternative"
  893  2026-05-23 23:48:27 sed -i 's|ea-php81|ea-php82|g' /opt/cpanel/ea-php81/root/etc/php-fpm.d/api.gookway.com.conf 2>/dev/null
  894  2026-05-23 23:48:39 systemctl status ea-php82-php-fpm 2>&1 | head -5
  895  2026-05-23 23:49:01 # Find the PHP 8.2 socket
  896  2026-05-23 23:49:01 ls /opt/cpanel/ea-php82/root/usr/var/run/php-fpm/
  897  2026-05-23 23:49:35 # Copy the FPM pool config to PHP 8.2
  898  2026-05-23 23:49:35 cp /opt/cpanel/ea-php81/root/etc/php-fpm.d/api.gookway.com.conf /opt/cpanel/ea-php82/root/etc/php-fpm.d/api.gookway.com.conf
  899  2026-05-23 23:49:35 # Fix the doc_root in the new config
  900  2026-05-23 23:49:35 sed -i 's|ea-php82|ea-php82|g' /opt/cpanel/ea-php82/root/etc/php-fpm.d/api.gookway.com.conf
  901  2026-05-23 23:49:35 sed -i 's|php_admin_value\[doc_root\].*|php_admin_value[doc_root] = "/home/buyenergy/public_html/api.gookway.com/public"|' /opt/cpanel/ea-php82/root/etc/php-fpm.d/api.gookway.com.conf
  902  2026-05-23 23:49:35 # Update Apache to use PHP 8.2 socket
  903  2026-05-23 23:49:35 NEW_SOCK="ef23ee6fcae174d324249c92911bf56f6d9f3597.sock"
  904  2026-05-23 23:49:35 sed -i "s|1c0199298d72d2b7bf72a8c24b021e2803c1d9f0.sock|${NEW_SOCK}|g" /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf
  905  2026-05-23 23:49:35 sed -i "s|ea-php81|ea-php82|g" /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf
  906  2026-05-23 23:49:35 cp /etc/apache2/conf.d/userdata/ssl/2_4/buyenergy/api.gookway.com/docroot.conf /etc/apache2/conf.d/userdata/std/2_4/buyenergy/api.gookway.com/docroot.conf
  907  2026-05-23 23:49:52 systemctl restart ea-php82-php-fpm
  908  2026-05-23 23:49:52 apachectl restart && curl -sk https://api.gookway.com/api/products | head -50
  909  2026-05-23 23:50:49 cat /opt/cpanel/ea-php82/root/etc/php-fpm.d/api.gookway.com.conf | head -20
  910  2026-05-23 23:51:30 sed -i 's|1c0199298d72d2b7bf72a8c24b021e2803c1d9f0.sock|ef23ee6fcae174d324249c92911bf56f6d9f3597.sock|g' /opt/cpanel/ea-php82/root/etc/php-fpm.d/api.gookway.com.conf
  911  2026-05-23 23:51:30 systemctl restart ea-php82-php-fpm
  912  2026-05-23 23:51:30 apachectl restart && curl -sk https://api.gookway.com/api/products | head -50
  913  2026-05-23 23:52:22 sed -i 's/ea-php81/ea-php82/g' /home/buyenergy/public_html/api.gookway.com/public/.htaccess
  914  2026-05-23 23:56:32 certbot certonly --manual --preferred-challenges dns -d gookway.com -d www.gookway.com
  915  2026-05-24 00:03:26 cat /etc/letsencrypt/live/gookway.com/fullchain.pem /etc/letsencrypt/live/gookway.com/privkey.pem > /var/cpanel/ssl/apache_tls/gookway.com/combined
  916  2026-05-24 00:03:26 apachectl restart && echo "Done"
  917  2026-05-24 00:04:04 mkdir -p /var/cpanel/ssl/apache_tls/gookway.com
  918  2026-05-24 00:04:04 cat /etc/letsencrypt/live/gookway.com/fullchain.pem /etc/letsencrypt/live/gookway.com/privkey.pem > /var/cpanel/ssl/apache_tls/gookway.com/combined
  919  2026-05-24 00:04:04 apachectl restart && echo "Done"
  920  2026-05-24 00:04:33 grep -n "SSLCertificateFile\|gookway.com:443" /etc/apache2/conf/httpd.conf | grep -v api| head -20
  921  2026-05-24 00:05:03 grep -n "ServerName gookway.com" /etc/apache2/conf/httpd.conf
  922  2026-05-24 00:05:24 grep -n "gookway.com" /etc/apache2/conf/httpd.conf | grep -v "api\|logistics\|buyenergy\|autodiscover\|cpanel\|webmail\|webdisk\|cpcalendar\|cpcontact" | head -20
  923  2026-05-24 00:05:47 grep -n "hedreg\|gookway" /etc/apache2/conf/httpd.conf | grep -v "api\|logistics\|admin\|buyenergy\|autodiscover\|cpanel\|webmail\|webdisk" | head -20
  924  2026-05-24 00:06:13 sed -n '305,390p' /etc/apache2/conf/httpd.conf
  925  2026-05-24 00:06:40 cat >> /etc/apache2/conf/httpd.conf << 'EOF'
  926  2026-05-24 16:32:06 <VirtualHost 147.93.89.104:443>
  927  2026-05-24 16:32:06   ServerName gookway.com
  928  2026-05-24 16:32:06   ServerAlias www.gookway.com
  929  2026-05-24 16:32:06   DocumentRoot /home/hedreg/public_html
  930  2026-05-24 16:32:06   SSLEngine on
  931  2026-05-24 16:32:06   SSLCertificateFile /var/cpanel/ssl/apache_tls/gookway.com/combined
  932  2026-05-24 16:32:06   <Directory "/home/hedreg/public_html">
  933  2026-05-24 16:32:06     AllowOverride All
  934  2026-05-24 16:32:06     Require all granted
  935  2026-05-24 16:32:06   </Directory>
  936  2026-05-24 16:32:06 </VirtualHost>
  937  2026-05-24 16:32:06 EOF
  938  2026-05-24 00:06:40 apachectl restart && echo "Done"
  939  2026-05-24 00:07:58 curl -Ik https://gookway.com 2>&1 | head -20
  940  2026-05-24 00:08:24 curl -Ik https://147.93.89.104 -H "Host: gookway.com" 2>&1 | head -20
  941  2026-05-24 00:08:52 echo | openssl s_client -connect gookway.com:443 -servername gookway.com 2>&1 | grep -E "issuer|subject|verify"
  942  2026-05-24 00:09:19 grep -n "gookway.buyenergyunits.com" /etc/apache2/conf/httpd.conf | head -10
  943  2026-05-24 00:09:49 cat /etc/letsencrypt/live/gookway.com/fullchain.pem /etc/letsencrypt/live/gookway.com/privkey.pem > /var/cpanel/ssl/apache_tls/gookway.buyenergyunits.com/combined
  944  2026-05-24 00:09:49 apachectl restart && echo "Done"
  945  2026-05-24 00:10:11 echo | openssl s_client -connect gookway.com:443 -servername gookway.com 2>&1 | grep -E "issuer|subject|verify"
  946  2026-05-24 00:11:57 cat > /home/hedreg/public_html/.htaccess << 'EOF'
  947  2026-05-24 16:32:06 RewriteEngine On
  948  2026-05-24 16:32:06 RewriteCond %{HTTPS} off
  949  2026-05-24 16:32:06 RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  950  2026-05-24 16:32:06 EOF
  951  2026-05-24 00:12:51 cat /home/hedreg/public_html/.htaccess
  952  2026-05-24 00:13:10 curl -Ik http://gookway.com | head -10
  953  2026-05-24 00:13:32 sed -i 's|ServerName gookway.buyenergyunits.com\n.*ServerAlias gookway.com||' /etc/apache2/conf/httpd.conf
  954  2026-05-24 00:14:06 mkdir -p /etc/apache2/conf.d/userdata/std/2_4/buyenergy/gookway.buyenergyunits.com/
  955  2026-05-24 00:14:06 cat > /etc/apache2/conf.d/userdata/std/2_4/buyenergy/gookway.buyenergyunits.com/redirect.conf << 'EOF'
  956  2026-05-24 16:32:06 RewriteEngine On
  957  2026-05-24 16:32:06 RewriteCond %{HTTPS} off
  958  2026-05-24 16:32:06 RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  959  2026-05-24 16:32:06 EOF
  960  2026-05-24 00:14:06 sed -i '803s|# Include "/etc/apache2/conf.d/userdata/std/2_4/buyenergy/gookway.buyenergyunits.com/\*.conf"|Include "/etc/apache2/conf.d/userdata/std/2_4/buyenergy/gookway.buyenergyunits.com/*.conf"|' /etc/apache2/conf/httpd.conf
  961  2026-05-24 00:14:06 apachectl restart && curl -Ik http://gookway.com | head -5