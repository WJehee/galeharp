{ config, lib, pkgs, ... }:

let
  cfg = config.services.galeharp;
in
{
  options.services.galeharp = {
    enable = lib.mkEnableOption "publishing the Galeharp static website";

    package = lib.mkOption {
      type = lib.types.package;
      description = ''
        The built Galeharp static site to publish. Defaults to the package
        exposed by the Galeharp flake.
      '';
    };

    webRoot = lib.mkOption {
      type = lib.types.path;
      default = "/var/www/galeharp";
      description = ''
        Directory the static files are published to. Point your existing
        HTTP(S) server's document root at this path.
      '';
    };
  };

  config = lib.mkIf cfg.enable {
    # Publish the built site under its own folder in /var/www. The symlink
    # points at the immutable store path, so a rebuild atomically swaps it.
    # The web server already running on the host serves files from here.
    systemd.tmpfiles.rules = [
      "L+ ${cfg.webRoot} - - - - ${cfg.package}"
    ];
  };
}
