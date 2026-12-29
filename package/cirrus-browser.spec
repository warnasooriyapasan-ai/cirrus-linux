%define version 0.23.4.1
%global debug_package %{nil}

Name:    cirrus-browser
Summary: Lightweight, macOS-inspired privacy web browser
Version: %{version}
Release: 1%{?dist}
Group:   web
License: GPL-3.0
URL:     https://github.com/warnasooriyapasan-ai/cirrus-linux
Source0: https://github.com/warnasooriyapasan-ai/cirrus-linux/releases/download/%{version}/cirrus-%{version}-x86_64_linux.tar.xz
Source1: https://github.com/warnasooriyapasan-ai/cirrus-linux/releases/download/%{version}/cirrus-%{version}-arm64_linux.tar.xz
Source2: io.github.warnasooriyapasan-ai.cirrus.metainfo.xml

%if 0%{?debbuild}
Packager: The Cirrus Authors <cirrus@users.noreply.github.com>
Provides: www-browser
%endif

Recommends: ca-certificates, xdg-utils
%if 0%{?debbuild}
Recommends: fonts-liberation, libvulkan1
%else
Recommends: liberation-fonts, vulkan-loader
%endif

%description
Lightweight, privacy-focused, macOS-inspired web browser for Linux based on
Helium and Chromium.

%prep
%ifarch x86_64 amd64
%setup -q -n cirrus-%{version}-x86_64_linux
%endif

%ifarch aarch64 arm64
%setup -q -T -b 1 -n cirrus-%{version}-arm64_linux
%endif

%build
# We are using prebuilt binaries

%install
%define cirrus_base /opt/cirrus
%define cirrusdir %{buildroot}%{cirrus_base}

mkdir -p %{cirrusdir} \
         %{buildroot}%{_bindir} \
         %{buildroot}%{_datadir}/applications \
         %{buildroot}%{_datadir}/metainfo \
         %{buildroot}%{_datadir}/icons/hicolor/256x256/apps

cp -a . %{cirrusdir}

%if 0%{?debbuild}
sed -Ei "s/(CHROME_VERSION_EXTRA=).*/\1deb/" \
    %{cirrusdir}/cirrus-wrapper
%else
sed -Ei "s/(CHROME_VERSION_EXTRA=).*/\1rpm/" \
    %{cirrusdir}/cirrus-wrapper
%endif

install -m 644 product_logo_256.png \
    %{buildroot}%{_datadir}/icons/hicolor/256x256/apps/cirrus.png

install -m 644 %{cirrusdir}/cirrus.desktop \
    %{buildroot}%{_datadir}/applications/

install -m 644 %{SOURCE2} \
    %{buildroot}%{_datadir}/metainfo/io.github.warnasooriyapasan-ai.cirrus.metainfo.xml

ln -sf %{cirrus_base}/cirrus-wrapper \
    %{buildroot}%{_bindir}/cirrus

%files
%defattr(-,root,root,-)
%{cirrus_base}/
%{_bindir}/cirrus
%{_datadir}/applications/cirrus.desktop
%{_datadir}/metainfo/io.github.warnasooriyapasan-ai.cirrus.metainfo.xml
%{_datadir}/icons/hicolor/256x256/apps/cirrus.png

%post
# Refresh icon cache and update desktop database
/usr/bin/update-desktop-database > /dev/null 2>&1 || :
/bin/touch --no-create %{_datadir}/icons/hicolor > /dev/null 2>&1 || :

if command -v apparmor_parser > /dev/null 2>&1 && [ -d /etc/apparmor.d ]; then
    cp %{cirrus_base}/apparmor.cfg /etc/apparmor.d/cirrus-browser
    apparmor_parser -r -W -T /etc/apparmor.d/cirrus-browser || :
fi

%postun
# Refresh icon cache and update desktop database
/usr/bin/update-desktop-database > /dev/null 2>&1 || :
case "$1" in
    0|remove|purge)
        /bin/touch --no-create %{_datadir}/icons/hicolor > /dev/null 2>&1
        /usr/bin/gtk-update-icon-cache %{_datadir}/icons/hicolor > /dev/null 2>&1 || :

        if [ -f /etc/apparmor.d/cirrus-browser ]; then
            if command -v apparmor_parser > /dev/null 2>&1; then
                apparmor_parser -R /etc/apparmor.d/cirrus-browser || :
            fi
            rm -f /etc/apparmor.d/cirrus-browser
        fi
        ;;
esac

%posttrans
/usr/bin/gtk-update-icon-cache %{_datadir}/icons/hicolor > /dev/null 2>&1 || :

%changelog
%if "%{_vendor}" != "debbuild"
%autochangelog
%endif
